import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Regra nova do React Compiler: os 5 usos atuais (estado do embla, medição de
    // altura) são intencionais e funcionam; reescrever sem teste visual arrisca regressão.
    rules: { 'react-hooks/set-state-in-effect': 'warn' },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
])

export default eslintConfig
