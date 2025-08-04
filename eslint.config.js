import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser
    },
    plugins: {},
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn'],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'], //Bắt dùng interface hoặc type thống nhất
      'react-hooks/rules-of-hooks': 'error', //Hook phải được gọi đúng chỗ (trong component/hook)
      'react-hooks/exhaustive-deps': 'warn', //useEffect, useMemo,... phải có đủ dependency
      'prettier/prettier': 'warn' //Cảnh báo nếu format code không đúng chuẩn Prettier
    }
  }
])
