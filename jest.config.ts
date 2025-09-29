// export default {
//     preset: "ts-jest",

// }

import type { Config } from "jest";
import { pathsToModuleNameMapper } from "ts-jest";

const tsConfig = require("./tsconfig.json");

if (!tsConfig.compilerOptions) {
  throw new Error("compilerOptions not found in tsconfig.json");
}

const { compilerOptions } = tsConfig;

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src/tests"],
  detectOpenHandles: true,
  transform: {
    "^.+\\.ts?$": "ts-jest",
  },
  testRegex: "(/__tests__/.*|(\\.|/)(test|spec))\\.ts?$",
  moduleFileExtensions: ["ts", "js", "json", "node"],
  modulePaths: [compilerOptions.baseUrl],
  moduleNameMapper: pathsToModuleNameMapper(compilerOptions.paths, {
    prefix: "<rootDir>/",
  }),
};

export default config;
