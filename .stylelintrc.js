module.exports = {
  plugins: ['stylelint-scss'],
  extends: ['stylelint-config-standard-scss', 'stylelint-config-recommended-scss'],
  rules: {
    indentation: 2,
    'string-quotes': 'double',
    'no-empty-source': null,
  },
  ignoreFiles: ['**/node_modules/**'],
};
