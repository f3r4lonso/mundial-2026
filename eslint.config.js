export default [
  { ignores: ['.superpowers/**', 'test-results/**', 'playwright-report/**', 'coverage/**'] },
  {
    files: ['**/*.{js,mjs}'],
    rules: {
      'no-unused-vars': 'error',
      'no-unreachable': 'error',
      'no-dupe-keys': 'error',
      'no-const-assign': 'error',
      'no-fallthrough': 'error',
      'no-debugger': 'error',
      'no-constant-binary-expression': 'error'
    }
  }
];
