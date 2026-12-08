import tseslint from 'typescript-eslint';
import { createIndependentModules, projectStructurePlugin } from 'eslint-plugin-project-structure';

const independentModulesConfig = createIndependentModules({
  modules: [
    { name: 'App', pattern: 'src/app/**', allowImportsFrom: ['src/app/**'] },
    {
      name: 'Entry',
      pattern: 'src/main.ts',
      allowImportsFrom: ['src/app/**'],
      errorMessage: 'main.ts starts app/ and nothing else.',
    },
  ],
});

export default tseslint.config({
  files: ['src/**/*.ts'],
  languageOptions: { parser: tseslint.parser },
  plugins: { 'project-structure': projectStructurePlugin },
  rules: { 'project-structure/independent-modules': ['error', independentModulesConfig] },
});
