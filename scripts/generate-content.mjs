
import {
    mkdirSync,
    readdirSync,
    readFileSync,
    writeFileSync,
  } from "node:fs";
  
  import path from "node:path";
  
  /* =========================================================
     ELF–PROSPECTA–SAS
     Automatic content registry generator
     ========================================================= */
  
  const projectRoot = process.cwd();
  
  const contentRoot = path.join(
    projectRoot,
    "src",
    "content"
  );
  
  const outputDirectory = path.join(
    projectRoot,
    "src",
    "generated"
  );
  
  const outputFile = path.join(
    outputDirectory,
    "content-registry.ts"
  );
  
  const locales = [
    "en",
    "fr",
  ];
  
  const discoveredFiles = [];
  
  const safeNamePattern =
    /^[a-z0-9][a-z0-9._-]*$/;
  
  function scanDirectory(
    directory,
    relativeDirectory
  ) {
    let entries;
  
    try {
      entries = readdirSync(
        directory,
        {
          withFileTypes: true,
        }
      );
    } catch (error) {
      if (error.code === "ENOENT") {
        return;
      }
  
      throw error;
    }
  
    for (const entry of entries) {
      if (
        !safeNamePattern.test(entry.name) ||
        entry.isSymbolicLink()
      ) {
        continue;
      }
  
      const absolutePath = path.join(
        directory,
        entry.name
      );
  
      const relativePath =
        `${relativeDirectory}/${entry.name}`;
  
      if (entry.isDirectory()) {
        scanDirectory(
          absolutePath,
          relativePath
        );
  
        continue;
      }
  
      if (
        entry.isFile() &&
        entry.name.endsWith(".page.ts")
      ) {
        discoveredFiles.push(
          relativePath
        );
      }
    }
  }
  
  for (const locale of locales) {
    scanDirectory(
      path.join(contentRoot, locale),
      locale
    );
  }
  
  const files = Array.from(
    new Set(discoveredFiles)
  ).sort();
  
  const imports = files.map(
    (file, index) => {
      const importPath = file.replace(
        /\.ts$/,
        ""
      );
  
      return (
        `import page${index} from ` +
        `"../content/${importPath}";`
      );
    }
  );
  
  const pageNames = files.map(
    (_, index) => `  page${index},`
  );
  
  const output = [
    "/* AUTO-GENERATED FILE. DO NOT EDIT. */",
  
    "",
  
    'import type { PageContent } from "../types/content";',
  
    "",
  
    ...imports,
  
    "",
  
    "export const GENERATED_PAGES: readonly PageContent[] = [",
  
    ...pageNames,
  
    "];",
  
    "",
  ].join("\n");
  
  mkdirSync(outputDirectory, {
    recursive: true,
  });
  
  let previousOutput = "";
  
  try {
    previousOutput = readFileSync(
      outputFile,
      "utf8"
    );
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }
  
  if (previousOutput !== output) {
    writeFileSync(
      outputFile,
      output,
      "utf8"
    );
  }
  
  console.log(
    `[ELF Content] Discovered ${files.length} localized page files.`
  );
  
  console.log(
    "[ELF Content] Registry: src/generated/content-registry.ts"
  );
  