# JasTipGo code comments

Read the comments next to each line in the [React Native app](../src), [PHP backend and SQL schema](../backend), [environment example](../.env.example), [Git ignore rules](../.gitignore), and [ESLint configuration](../eslint.config.js). A line with several expressions or arguments has one note that covers that line. Blank lines act as spacing.

Strict JSON files have a separate annotated JSONC copy for each file. The app and its tools still read the original JSON. Edit the original to change behavior.

- [.claude/settings.json](annotated/.claude/settings.jsonc)
- [.vscode/extensions.json](annotated/.vscode/extensions.jsonc)
- [.vscode/settings.json](annotated/.vscode/settings.jsonc)
- [app.json](annotated/app.jsonc)
- [assets/expo.icon/icon.json](annotated/assets/expo.icon/icon.jsonc)
- [package-lock.json](annotated/package-lock.jsonc)
- [package.json](annotated/package.jsonc)
- [tsconfig.json](annotated/tsconfig.jsonc)

The [individual image asset list](assets.md) covers PNGs. The [SVG icon](../assets/expo.icon/Assets/expo-symbol%202.svg) has XML comments in its source. [README](../README.md), [AGENTS](../AGENTS.md), and [LICENSE](../LICENSE) are project instructions and terms.

## How the app fits together

Expo Router opens the root layout, which restores the stored session before choosing the authenticated stack or login screen. Screen loaders call the session provider, which attaches the current account token and role to JSON requests. PHP validates those requests and reads or writes MySQL. The web and native clients use different map components but share the same trip and check-in data.

The checkout, top-up, and settlement rules live in PHP and the database. The UI can change how the controls look and when they appear. Changes to stock, price, balance, status transitions, permission checks, or retry behavior must stay consistent with the API and schema.

## Review of the latest feature update

| Feature | Code path and effect |
| --- | --- |
| Favorites tab | The tab uses the existing catalog endpoint with the favorites flag. The SQL query scopes favorites to the signed-in user and filters out inactive trips. |
| Native session migration | SecureStore reads the old AsyncStorage session once and removes it after saving the secure copy. Web continues using AsyncStorage. |
| Image preparation | Image Picker returns a URI. Image Manipulator caps the longest side at 1600 pixels, encodes JPEG at 0.75 quality, and returns Base64 for the PHP uploader. |
| Order detail | The screen handles a missing or null items array. Product IDs identify each order row and match the backend response. |
| Tab icons | The review corrected the icon callback’s type and named its returned component so the tab code passes TypeScript and ESLint. |

The native storage key is shared across API base URLs. Changing the API on an installed native app can surface the prior server’s session until the new API rejects it. The web storage key already includes the URL. Small-screen catalog columns depend on the available width after subtracting padding and the grid gap. Camera, device SecureStore, and GPS need verification on a phone.
