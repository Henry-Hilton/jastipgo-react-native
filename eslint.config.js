// Source comment. Editing it updates the explanation only.
// Apply the Expo flat lint rules. Changing the ignore list changes which files ESLint checks.

// Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
const { defineConfig } = require('eslint/config');
// Assigns expoConfig from the expression shown. Edits change the value passed to later logic in this scope.
const expoConfig = require('eslint-config-expo/flat');

// Assigns exports from the expression shown. Edits change the value passed to later logic in this scope.
module.exports = defineConfig([expoConfig, { ignores: ['dist/*'] }]);
