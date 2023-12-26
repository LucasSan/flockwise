import { JestConfigWithTsJest, pathsToModuleNameMapper } from 'ts-jest';
import { compilerOptions } from '../tsConfig.json';

const jestConfig: JestConfigWithTsJest = {
  preset: 'ts-jest',
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: './',
  roots: ['src'],
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/modules/**/*.controller.ts',
    'src/modules/**/*.service.ts',
    'src/modules/**/*.repository.ts',
    'src/auth/*/.guard.ts',
  ],
  coveragePathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/src/main.ts',
    '<rootDir>/src/database/',
    '.interface.ts',
    '.module.ts',
    '.mock.ts',
    '.dto.ts',
    '.model.ts',
  ],
  coverageThreshold: {
    global: {
      branches: 50,
      functions: 70,
      lines: 80,
      statements: 80,
    },
  },
  testEnvironment: 'node',
  clearMocks: true,

  moduleDirectories: ['node_modules', '<rootDir>'],

  // Be able to use path aliases from tsconfig.json in jest tests.
  moduleNameMapper: pathsToModuleNameMapper(compilerOptions.paths, {
    prefix: '<rootDir>/',
  }),
};

export default jestConfig;
