import {fileURLToPath} from 'node:url';
import ts from 'typescript';
import {pathsToModuleNameMapper} from 'ts-jest';

const {config} = ts.readConfigFile(
    fileURLToPath(new URL('./tsconfig.json', import.meta.url)),
    ts.sys.readFile
);

export default {
    preset: 'ts-jest',
    testEnvironment: 'jest-environment-jsdom',
    transform: {
        '^.+\\.tsx?$': 'ts-jest',
        // process `*.tsx` files with `ts-jest`
    },
    moduleNameMapper: {
        ...pathsToModuleNameMapper(config.compilerOptions.paths, {prefix: '<rootDir>/'}),
        '\\.(gif|ttf|eot|svg|png|jpg)$': 'identity-obj-proxy',
        '\\.css$': 'identity-obj-proxy',
    },
    modulePathIgnorePatterns: ['<rootDir>/templates/'],
    setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
};
