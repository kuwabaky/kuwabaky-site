import boundaries from "eslint-plugin-boundaries";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // 静的書き出しでは画像の最適化が動かない。アイコンは書き出し済みの小さな PNG なので <img> で置く。
      "@next/next/no-img-element": "off",
    },
  },
  // 構成の境界（AGENTS.md の「構成の決まり」）
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { boundaries },
    settings: {
      "import/resolver": { typescript: { alwaysTryTypes: true } },
      "boundaries/elements": [
        { type: "app", pattern: "src/app" },
        { type: "feature", pattern: "src/features/*" },
        { type: "shared", pattern: "src/shared" },
      ],
    },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          policies: [
            // 同じ要素の中（同じ機能の中、shared の中、app の中）は自由に読む
            { allow: { dependency: { relationship: { to: "internal" } } } },
            // react、next などの外のパッケージ
            { allow: { to: { origin: "external" } } },
            // 機能と app は shared を読める
            {
              from: { element: { types: ["app", "feature"] } },
              allow: { to: { element: { type: "shared" } } },
            },
            // app は機能を index.ts からだけ読む
            {
              from: { element: { type: "app" } },
              allow: { to: { element: { type: "feature", fileInternalPath: "index.ts" } } },
            },
          ],
          message:
            "{{ from.element.type }} から {{ to.element.type }} のこのファイルは import できない。機能は index.ts からだけ読み、機能から別の機能、shared から機能は読まない（AGENTS.md の構成の決まり）。",
        },
      ],
      // どの要素にも入らないファイルを src/ に置かせない
      "boundaries/no-unknown-files": "error",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
