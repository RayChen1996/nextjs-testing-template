import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const tsExtensions = new Set([".ts", ".tsx"]);

export async function resolve(specifier, context, nextResolve) {
  if (specifier === "next/image") {
    return {
      url: new URL("./test-next-image.mjs", import.meta.url).href,
      shortCircuit: true,
    };
  }

  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (!tsExtensions.has(extname(url))) {
    return nextLoad(url, context);
  }

  const source = await readFile(new URL(url));
  const transformed = ts.transpileModule(source.toString(), {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.NodeNext,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
      allowSyntheticDefaultImports: true,
      resolveJsonModule: true,
    },
    fileName: url,
  });

  return {
    format: "module",
    source: transformed.outputText,
    shortCircuit: true,
  };
}
