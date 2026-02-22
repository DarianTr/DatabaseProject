const esbuild = require("esbuild");

esbuild
  .build({
    entryPoints: ["frontend/Application.tsx", "frontend/styles.css"],
    outdir: "public/assets",
    bundle: true,
      minify: false,
      watch: true,
          plugins: [],
  })
  .then(() => console.log("build complete"))
  .catch(() => process.exit(1));
