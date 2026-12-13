import { assetImports } from "./asset-imports.mjs";

// Custom lint rules, composed into one oxlint plugin under the "template"
// namespace.
//
// To add a rule: create a sibling file exporting the rule object, import it
// here, register it below, and enable it in .oxlintrc.json under "template/".

const plugin = {
  meta: { name: "template" },
  rules: {
    "asset-imports": assetImports,
  },
};

export default plugin;
