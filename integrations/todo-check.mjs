// Prints a warning during `npm run build` for every placeholder ("TODO")
// still left in src/config.ts, so nothing ships by accident. No need to edit.
export default function todoCheck(settings) {
  return {
    name: "csa-todo-check",
    hooks: {
      "astro:build:start": ({ logger }) => {
        const found = [];
        const walk = (value, path) => {
          if (typeof value === "string" && value.includes("TODO")) found.push(path);
          else if (value && typeof value === "object")
            for (const [k, v] of Object.entries(value)) walk(v, path ? `${path}.${k}` : k);
        };
        walk(settings, "");
        if (found.length) {
          logger.warn(
            `Placeholders left in src/config.ts (fill these in before launch):\n  - ${found.join("\n  - ")}`,
          );
        }
      },
    },
  };
}
