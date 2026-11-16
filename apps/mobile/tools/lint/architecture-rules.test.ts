import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";

const eslint = new ESLint({ cwd: process.cwd(), overrideConfigFile: "eslint.config.mjs" });

async function ruleIdsFor(code: string, filePath: string): Promise<string[]> {
  const [result] = await eslint.lintText(code, { filePath });
  return (result?.messages ?? []).map((message) => message.ruleId ?? "parse-error");
}

const COMPONENT_FILE = "src/features/listings/components/example.tsx";

describe("component rules", () => {
  it("rejects .map inside JSX", async () => {
    const code = `export function List({ items }: { items: string[] }) {
  return <View>{items.map((item) => <Text key={item}>{item}</Text>)}</View>;
}
`;
    expect(await ruleIdsFor(code, COMPONENT_FILE)).toContain("no-restricted-syntax");
  });

  it("rejects nested ternaries inside JSX", async () => {
    const code = `export function Tag({ a, b }: { a: boolean; b: boolean }) {
  return <Text>{a ? (b ? "x" : "y") : "z"}</Text>;
}
`;
    expect(await ruleIdsFor(code, COMPONENT_FILE)).toContain("no-restricted-syntax");
  });

  it("accepts a flat component", async () => {
    const code = `export function Tag({ label }: { label: string }) {
  return <Text>{label}</Text>;
}
`;
    expect(await ruleIdsFor(code, COMPONENT_FILE)).toEqual([]);
  });
});

describe("function rules", () => {
  it("rejects a function longer than 20 lines", async () => {
    const body = Array.from({ length: 21 }, (_, index) => `  const value${index} = ${index};`).join("\n");
    const code = `export function long() {\n${body}\n  return value0;\n}\n`;
    expect(await ruleIdsFor(code, "src/shared/lib/long.ts")).toContain("max-lines-per-function");
  });

  it("rejects a function with too many branches", async () => {
    const code = `export function branchy(n: number): number {
  if (n === 1) return 1;
  if (n === 2) return 2;
  if (n === 3) return 3;
  if (n === 4) return 4;
  if (n === 5) return 5;
  return 0;
}
`;
    expect(await ruleIdsFor(code, "src/shared/lib/branchy.ts")).toContain("complexity");
  });

  it("rejects more than three parameters", async () => {
    const code = `export function many(a: number, b: number, c: number, d: number): number {
  return a + b + c + d;
}
`;
    expect(await ruleIdsFor(code, "src/shared/lib/many.ts")).toContain("max-params");
  });

  it("rejects the any type", async () => {
    const code = `export const value: any = 1;\n`;
    expect(await ruleIdsFor(code, "src/shared/lib/any.ts")).toContain("@typescript-eslint/no-explicit-any");
  });
});

describe("boundary rules", () => {
  it("rejects shared code importing a feature", async () => {
    const code = `import { isVisibleInSearch } from "../../../features/listings/domain/listing-status";
export const used = isVisibleInSearch;
`;
    expect(await ruleIdsFor(code, "src/shared/ui/status-badge/example.ts")).toContain("boundaries/dependencies");
  });

  it("accepts a feature importing shared code", async () => {
    const code = `import { StatusBadge } from "../../../shared/ui/status-badge/status-badge";
export const used = StatusBadge;
`;
    expect(await ruleIdsFor(code, "src/features/listings/components/example.ts")).toEqual([]);
  });

  it("rejects domain code importing React Native", async () => {
    const code = `import { View } from "react-native";
export const used = View;
`;
    expect(await ruleIdsFor(code, "src/features/listings/domain/example.ts")).toContain("no-restricted-imports");
  });

  it("rejects domain code importing hooks", async () => {
    const code = `import { useListingStatus } from "../hooks/use-listing-status";
export const used = useListingStatus;
`;
    expect(await ruleIdsFor(code, "src/features/listings/domain/example.ts")).toContain("boundaries/dependencies");
  });
});

describe("project sources", () => {
  it("pass their own rules", async () => {
    const results = await eslint.lintFiles(["App.tsx", "src/**/*.{ts,tsx}"]);
    const errors = results.flatMap((result) =>
      result.messages.map((message) => `${result.filePath}: ${message.ruleId} ${message.message}`),
    );
    expect(errors).toEqual([]);
  });
});
