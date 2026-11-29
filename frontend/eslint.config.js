// Vite'in React sablonundaki kurulum. `npm run lint` package.json'da yillardir
// duruyordu ama eslint ne bagimliliklarda ne config'de vardi; komut hic
// calismiyordu.
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default [
  { ignores: ['dist'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      // Buyuk harfle baslayan isimler JSX bilesenleridir; cekirdek kural JSX
      // kullanimini gormuyor.
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      // Bilesenle ayni dosyadan bilincli olarak disa acilan yardimcilar. Kural
      // yalnizca gelistirmedeki hot reload'u ilgilendiriyor; isimler acikca
      // yaziliyor ki yeni bir istisna sessizce eklenmesin.
      'react-refresh/only-export-components': ['warn', {
        allowConstantExport: true,
        allowExportNames: ['useLanguage', 'parseAnswer', 'isStructuredAnswer'],
      }],
    },
  },
  {
    // Node ortaminda calisan config dosyalari.
    files: ['*.config.js'],
    languageOptions: { globals: globals.node },
  },
];
