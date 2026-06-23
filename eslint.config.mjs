import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...nextVitals,
  {
    rules: {
      '@next/next/no-page-custom-font': 'off'
    }
  },
  {
    ignores: ['.next/**', 'node_modules/**', 'data/**']
  }
];

export default config;
