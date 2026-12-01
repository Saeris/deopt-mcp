import { defineConfig } from "vite-plus";
import { lint, fmt, mergeLint } from "@saeris/configs";

export default defineConfig({
  lint: mergeLint(lint, {
    // The fixture workloads are badly written on purpose: their megamorphic sites,
    // deopt loops and map churn are what the parser tests assert on. A lint fix (or
    // autofix) there would quietly remove the behaviour under test.
    ignorePatterns: ["packages/deoptkit/fixtures/workloads/**"]
  }),
  fmt,
  run: {
    tasks: {
      build: { command: "vp run -r build", cache: true }
    }
  },
  // Each workspace package carries its own Vitest settings; the root only lists them.
  test: {
    projects: ["packages/*"]
  }
});
