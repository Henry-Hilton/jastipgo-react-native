// Apply the Expo flat lint rules. Changing the ignore list changes which files ESLint checks.

const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([expoConfig, { ignores: ['dist/*'] }]);
