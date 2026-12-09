
import {
    mkdirSync,
    readdirSync,
    readFileSync,
    writeFileSync,
  } from "node:fs";
  
  import path from "node:path";
  
  /* =========================================================
     ELF–PROSPECTA–SAS
     Automatic public media manifest generator
     ========================================================= */
  
  const projectRoot = process.cwd();
  
  const publicDirectory = path.join(
    projectRoot,
    "public"
  );
  
  const outputDirectory = path.join(
    projectRoot,
    "src",
    "generated"
  );
  
  const outputFile = path.join(
    outputDirectory,
    "media-manifest.json"
  );
  
  const mediaRoots = [
    "images",
    "documents",
    "videos",
    "icons",
    "fonts",
  ];
  
  const safeNamePattern =
    /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;
  
  const discoveredFiles = [];
  
  function scanDirectory(
    directory,
    publicPrefix
  ) {
    let entries;
  
    try {
      entries = readdirSync(directory, {
        withFileTypes: true,
      });
    } catch (error) {
      if (error.code === "ENOENT") {
        return;
      }
  
      throw error;
    }
  
    for (const entry of entries) {
      // Ignore hidden files, symbolic links
      // and unsupported filename characters.
  
      if (
        !safeNamePattern.test(entry.name) ||
        entry.isSymbolicLink()
      ) {
        continue;
      }
  
      const fullPath = path.join(
        directory,
        entry.name
      );
  
      const publicPath =
        `${publicPrefix}/${entry.name}`;
  
      if (entry.isDirectory()) {
        scanDirectory(
          fullPath,
          publicPath
        );
      } else if (entry.isFile()) {
        discoveredFiles.push(publicPath);
      }
    }
  }
  
  for (const root of mediaRoots) {
    scanDirectory(
      path.join(publicDirectory, root),
      `/${root}`
    );
  }
  
  const files = Array.from(
    new Set(discoveredFiles)
  ).sort();
  
  const manifest = {
    version: 1,
    files,
  };
  
  const output =
    JSON.stringify(manifest, null, 2) + "\n";
  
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
    `[ELF Media] Indexed ${files.length} public media files.`
  );
  
  console.log(
    "[ELF Media] Manifest: src/generated/media-manifest.json"
  );
  