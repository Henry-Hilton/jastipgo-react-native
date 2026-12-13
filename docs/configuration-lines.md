# Configuration line notes

Each entry pairs a nonempty physical line with its effect. The line number links to the original file. A line containing several operations is explained together. Blank lines separate code visually.

## .claude/settings.json

- [1](../.claude/settings.json#L1) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [2](../.claude/settings.json#L2) <code>&quot;enabledPlugins&quot;: {</code> — Sets the enabledPlugins option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [3](../.claude/settings.json#L3) <code>&quot;expo@claude-plugins-official&quot;: true</code> — Sets the expo@claude-plugins-official option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [4](../.claude/settings.json#L4) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [5](../.claude/settings.json#L5) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.

## .env.example

- [1](../.env.example#L1) <code># Show the public API URL override. A different base URL points the app and its requests at another server.</code> — Source comment. Editing it updates the explanation only.
- [3](../.env.example#L3) <code>EXPO_PUBLIC_API_BASE_URL=https://ubaya.fun/react/160423172</code> — Selects the API base URL and strips trailing separators in the client. Changing it routes accounts and data to a different server. Public Expo variables are bundled into the client.

## .gitignore

- [1](../.gitignore#L1) <code># Keep credentials, local dependencies, native build folders and uploads out of Git. Changing this file does not untrack files already committed.</code> — Source comment. Editing it updates the explanation only.
- [3](../.gitignore#L3) <code># Learn more https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files</code> — Source comment. Editing it updates the explanation only.
- [5](../.gitignore#L5) <code># dependencies</code> — Source comment. Editing it updates the explanation only.
- [6](../.gitignore#L6) <code>node_modules/</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [8](../.gitignore#L8) <code># Expo</code> — Source comment. Editing it updates the explanation only.
- [9](../.gitignore#L9) <code>.expo/</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [10](../.gitignore#L10) <code>dist/</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [11](../.gitignore#L11) <code>web-build/</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [12](../.gitignore#L12) <code>expo-env.d.ts</code> — Matches an ignore rule. Editing it changes which untracked paths Git notices.
- [14](../.gitignore#L14) <code># Native</code> — Source comment. Editing it updates the explanation only.
- [15](../.gitignore#L15) <code>.kotlin/</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [16](../.gitignore#L16) <code>*.orig.*</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [17](../.gitignore#L17) <code>*.jks</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [18](../.gitignore#L18) <code>*.p8</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [19](../.gitignore#L19) <code>*.p12</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [20](../.gitignore#L20) <code>*.key</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [21](../.gitignore#L21) <code>*.mobileprovision</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [23](../.gitignore#L23) <code># Metro</code> — Source comment. Editing it updates the explanation only.
- [24](../.gitignore#L24) <code>.metro-health-check*</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [26](../.gitignore#L26) <code># debug</code> — Source comment. Editing it updates the explanation only.
- [27](../.gitignore#L27) <code>npm-debug.*</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [28](../.gitignore#L28) <code>yarn-debug.*</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [29](../.gitignore#L29) <code>yarn-error.*</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [31](../.gitignore#L31) <code># macOS</code> — Source comment. Editing it updates the explanation only.
- [32](../.gitignore#L32) <code>.DS_Store</code> — Matches an ignore rule. Editing it changes which untracked paths Git notices.
- [33](../.gitignore#L33) <code>*.pem</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [35](../.gitignore#L35) <code># local env files</code> — Source comment. Editing it updates the explanation only.
- [36](../.gitignore#L36) <code>.env*.local</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [38](../.gitignore#L38) <code># typescript</code> — Source comment. Editing it updates the explanation only.
- [39](../.gitignore#L39) <code>*.tsbuildinfo</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [41](../.gitignore#L41) <code>example</code> — Matches an ignore rule. Editing it changes which untracked paths Git notices.
- [43](../.gitignore#L43) <code># generated native folders</code> — Source comment. Editing it updates the explanation only.
- [44](../.gitignore#L44) <code>/ios</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [45](../.gitignore#L45) <code>/android</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [47](../.gitignore#L47) <code># Backend secrets and user uploads</code> — Source comment. Editing it updates the explanation only.
- [48](../.gitignore#L48) <code>/backend/config.php</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [49](../.gitignore#L49) <code>/backend/images/*</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.
- [50](../.gitignore#L50) <code>!/backend/images/.htaccess</code> — Matches paths Git should ignore, or re-includes them when prefixed with an exclamation mark. Changing the pattern changes which untracked files Git notices.

## .vscode/extensions.json

- [1](../.vscode/extensions.json#L1) <code>{ &quot;recommendations&quot;: [&quot;expo.vscode-expo-tools&quot;] }</code> — Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.

## .vscode/settings.json

- [1](../.vscode/settings.json#L1) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [2](../.vscode/settings.json#L2) <code>&quot;editor.codeActionsOnSave&quot;: {</code> — Sets the editor.codeActionsOnSave option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [3](../.vscode/settings.json#L3) <code>&quot;source.fixAll&quot;: &quot;explicit&quot;,</code> — Sets the source.fixAll option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [4](../.vscode/settings.json#L4) <code>&quot;source.organizeImports&quot;: &quot;explicit&quot;,</code> — Sets the source.organizeImports option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [5](../.vscode/settings.json#L5) <code>&quot;source.sortMembers&quot;: &quot;explicit&quot;</code> — Sets the source.sortMembers option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [6](../.vscode/settings.json#L6) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [7](../.vscode/settings.json#L7) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.

## app.json

- [1](../app.json#L1) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [2](../app.json#L2) <code>&quot;expo&quot;: {</code> — Sets root of the Expo project settings. Changes take effect the next time the corresponding tool loads or builds the project.
- [3](../app.json#L3) <code>&quot;name&quot;: &quot;JasTipGo&quot;,</code> — Sets project, icon or package name. Changes take effect the next time the corresponding tool loads or builds the project.
- [4](../app.json#L4) <code>&quot;slug&quot;: &quot;jastipgo&quot;,</code> — Sets URL-friendly Expo project name. Changes take effect the next time the corresponding tool loads or builds the project.
- [5](../app.json#L5) <code>&quot;version&quot;: &quot;1.0.0&quot;,</code> — Sets public application version. Changes take effect the next time the corresponding tool loads or builds the project.
- [6](../app.json#L6) <code>&quot;orientation&quot;: &quot;portrait&quot;,</code> — Sets allowed device orientation. Changes take effect the next time the corresponding tool loads or builds the project.
- [7](../app.json#L7) <code>&quot;icon&quot;: &quot;./assets/images/icon.png&quot;,</code> — Sets primary icon asset. Changes take effect the next time the corresponding tool loads or builds the project.
- [8](../app.json#L8) <code>&quot;scheme&quot;: &quot;jastipgo&quot;,</code> — Sets deep-link prefix. Changes take effect the next time the corresponding tool loads or builds the project.
- [9](../app.json#L9) <code>&quot;userInterfaceStyle&quot;: &quot;light&quot;,</code> — Sets system theme policy. Changes take effect the next time the corresponding tool loads or builds the project.
- [10](../app.json#L10) <code>&quot;ios&quot;: {</code> — Sets iOS-specific settings. Changes take effect the next time the corresponding tool loads or builds the project.
- [11](../app.json#L11) <code>&quot;icon&quot;: &quot;./assets/expo.icon&quot;</code> — Sets primary icon asset. Changes take effect the next time the corresponding tool loads or builds the project.
- [12](../app.json#L12) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [13](../app.json#L13) <code>&quot;android&quot;: {</code> — Sets Android-specific settings. Changes take effect the next time the corresponding tool loads or builds the project.
- [14](../app.json#L14) <code>&quot;adaptiveIcon&quot;: {</code> — Sets Android launcher icon layers. Changes take effect the next time the corresponding tool loads or builds the project.
- [15](../app.json#L15) <code>&quot;backgroundColor&quot;: &quot;#E6F4FE&quot;,</code> — Sets background fill. Changes take effect the next time the corresponding tool loads or builds the project.
- [16](../app.json#L16) <code>&quot;foregroundImage&quot;: &quot;./assets/images/android-icon-foreground.png&quot;,</code> — Sets Android icon foreground image. Changes take effect the next time the corresponding tool loads or builds the project.
- [17](../app.json#L17) <code>&quot;backgroundImage&quot;: &quot;./assets/images/android-icon-background.png&quot;,</code> — Sets Android icon background image. Changes take effect the next time the corresponding tool loads or builds the project.
- [18](../app.json#L18) <code>&quot;monochromeImage&quot;: &quot;./assets/images/android-icon-monochrome.png&quot;</code> — Sets Android themed icon layer. Changes take effect the next time the corresponding tool loads or builds the project.
- [19](../app.json#L19) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [20](../app.json#L20) <code>&quot;predictiveBackGestureEnabled&quot;: false</code> — Sets Android predictive-back behavior. Changes take effect the next time the corresponding tool loads or builds the project.
- [21](../app.json#L21) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [22](../app.json#L22) <code>&quot;web&quot;: {</code> — Sets web export settings. Changes take effect the next time the corresponding tool loads or builds the project.
- [23](../app.json#L23) <code>&quot;output&quot;: &quot;server&quot;,</code> — Sets app export mode. Changes take effect the next time the corresponding tool loads or builds the project.
- [24](../app.json#L24) <code>&quot;favicon&quot;: &quot;./assets/images/favicon.png&quot;</code> — Sets browser tab icon. Changes take effect the next time the corresponding tool loads or builds the project.
- [25](../app.json#L25) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [26](../app.json#L26) <code>&quot;plugins&quot;: [</code> — Sets Expo plugins that generate platform configuration. Changes take effect the next time the corresponding tool loads or builds the project.
- [27](../app.json#L27) <code>&quot;expo-router&quot;,</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [28](../app.json#L28) <code>&quot;expo-secure-store&quot;,</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [29](../app.json#L29) <code>[</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [30](../app.json#L30) <code>&quot;expo-splash-screen&quot;,</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [31](../app.json#L31) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [32](../app.json#L32) <code>&quot;backgroundColor&quot;: &quot;#208AEF&quot;,</code> — Sets background fill. Changes take effect the next time the corresponding tool loads or builds the project.
- [33](../app.json#L33) <code>&quot;image&quot;: &quot;./assets/images/splash-icon.png&quot;,</code> — Sets image asset referenced by the build tool. Changes take effect the next time the corresponding tool loads or builds the project.
- [34](../app.json#L34) <code>&quot;imageWidth&quot;: 76</code> — Sets display width of the splash image. Changes take effect the next time the corresponding tool loads or builds the project.
- [35](../app.json#L35) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [36](../app.json#L36) <code>],</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [37](../app.json#L37) <code>[</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [38](../app.json#L38) <code>&quot;expo-image-picker&quot;,</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [39](../app.json#L39) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [40](../app.json#L40) <code>&quot;microphonePermission&quot;: false,</code> — Sets whether the image picker requests a microphone permission. Changes take effect the next time the corresponding tool loads or builds the project.
- [41](../app.json#L41) <code>&quot;photosPermission&quot;: &quot;Izinkan JasTipGo memilih foto barang.&quot;,</code> — Sets iOS photo access prompt text. Changes take effect the next time the corresponding tool loads or builds the project.
- [42](../app.json#L42) <code>&quot;cameraPermission&quot;: &quot;Izinkan JasTipGo mengambil foto barang dan selfie check-in.&quot;</code> — Sets camera access prompt text. Changes take effect the next time the corresponding tool loads or builds the project.
- [43](../app.json#L43) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [44](../app.json#L44) <code>],</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [45](../app.json#L45) <code>[</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [46](../app.json#L46) <code>&quot;expo-location&quot;,</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [47](../app.json#L47) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [48](../app.json#L48) <code>&quot;locationWhenInUsePermission&quot;: &quot;Izinkan JasTipGo mengambil lokasi saat check-in trip.&quot;</code> — Sets foreground location prompt text. Changes take effect the next time the corresponding tool loads or builds the project.
- [49](../app.json#L49) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [50](../app.json#L50) <code>]</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [51](../app.json#L51) <code>],</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [52](../app.json#L52) <code>&quot;experiments&quot;: {</code> — Sets optional Expo compiler and routing features. Changes take effect the next time the corresponding tool loads or builds the project.
- [53](../app.json#L53) <code>&quot;typedRoutes&quot;: true,</code> — Sets generation of typed Expo Router destinations. Changes take effect the next time the corresponding tool loads or builds the project.
- [54](../app.json#L54) <code>&quot;reactCompiler&quot;: true</code> — Sets automatic React compiler optimization. Changes take effect the next time the corresponding tool loads or builds the project.
- [55](../app.json#L55) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [56](../app.json#L56) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [57](../app.json#L57) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.

## assets/expo.icon/icon.json

- [1](../assets/expo.icon/icon.json#L1) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [2](../assets/expo.icon/icon.json#L2) <code>&quot;fill&quot; : {</code> — Sets the fill option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [3](../assets/expo.icon/icon.json#L3) <code>&quot;automatic-gradient&quot; : &quot;extended-srgb:0.00000,0.47843,1.00000,1.00000&quot;</code> — Sets the automatic-gradient option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [4](../assets/expo.icon/icon.json#L4) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [5](../assets/expo.icon/icon.json#L5) <code>&quot;groups&quot; : [</code> — Sets the groups option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [6](../assets/expo.icon/icon.json#L6) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [7](../assets/expo.icon/icon.json#L7) <code>&quot;layers&quot; : [</code> — Sets the layers option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [8](../assets/expo.icon/icon.json#L8) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [9](../assets/expo.icon/icon.json#L9) <code>&quot;image-name&quot; : &quot;expo-symbol 2.svg&quot;,</code> — Sets the image-name option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [10](../assets/expo.icon/icon.json#L10) <code>&quot;name&quot; : &quot;expo-symbol 2&quot;,</code> — Sets project, icon or package name. Changes take effect the next time the corresponding tool loads or builds the project.
- [11](../assets/expo.icon/icon.json#L11) <code>&quot;position&quot; : {</code> — Sets the position option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [12](../assets/expo.icon/icon.json#L12) <code>&quot;scale&quot; : 1,</code> — Sets the scale option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [13](../assets/expo.icon/icon.json#L13) <code>&quot;translation-in-points&quot; : [</code> — Sets the translation-in-points option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [14](../assets/expo.icon/icon.json#L14) <code>1.1008400065293245e-05,</code> — Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
- [15](../assets/expo.icon/icon.json#L15) <code>-16.046875</code> — Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
- [16](../assets/expo.icon/icon.json#L16) <code>]</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [17](../assets/expo.icon/icon.json#L17) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [18](../assets/expo.icon/icon.json#L18) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [19](../assets/expo.icon/icon.json#L19) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [20](../assets/expo.icon/icon.json#L20) <code>&quot;image-name&quot; : &quot;grid.png&quot;,</code> — Sets the image-name option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [21](../assets/expo.icon/icon.json#L21) <code>&quot;name&quot; : &quot;grid&quot;</code> — Sets project, icon or package name. Changes take effect the next time the corresponding tool loads or builds the project.
- [22](../assets/expo.icon/icon.json#L22) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [23](../assets/expo.icon/icon.json#L23) <code>],</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [24](../assets/expo.icon/icon.json#L24) <code>&quot;shadow&quot; : {</code> — Sets the shadow option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [25](../assets/expo.icon/icon.json#L25) <code>&quot;kind&quot; : &quot;neutral&quot;,</code> — Sets the kind option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [26](../assets/expo.icon/icon.json#L26) <code>&quot;opacity&quot; : 0.5</code> — Sets the opacity option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [27](../assets/expo.icon/icon.json#L27) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [28](../assets/expo.icon/icon.json#L28) <code>&quot;translucency&quot; : {</code> — Sets the translucency option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [29](../assets/expo.icon/icon.json#L29) <code>&quot;enabled&quot; : true,</code> — Sets the enabled option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [30](../assets/expo.icon/icon.json#L30) <code>&quot;value&quot; : 0.5</code> — Sets the value option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [31](../assets/expo.icon/icon.json#L31) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [32](../assets/expo.icon/icon.json#L32) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [33](../assets/expo.icon/icon.json#L33) <code>],</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [34](../assets/expo.icon/icon.json#L34) <code>&quot;supported-platforms&quot; : {</code> — Sets the supported-platforms option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [35](../assets/expo.icon/icon.json#L35) <code>&quot;circles&quot; : [</code> — Sets the circles option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [36](../assets/expo.icon/icon.json#L36) <code>&quot;watchOS&quot;</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [37](../assets/expo.icon/icon.json#L37) <code>],</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [38](../assets/expo.icon/icon.json#L38) <code>&quot;squares&quot; : &quot;shared&quot;</code> — Sets the squares option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [39](../assets/expo.icon/icon.json#L39) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [40](../assets/expo.icon/icon.json#L40) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.

## eslint.config.js

- [1](../eslint.config.js#L1) <code>// Apply the Expo flat lint rules. Changing the ignore list changes which files ESLint checks.</code> — Source comment. Editing it updates the explanation only.
- [3](../eslint.config.js#L3) <code>const { defineConfig } = require(&#x27;eslint/config&#x27;);</code> — Introduces the named value or binding. Changing its initializer affects the later expressions that use it.
- [4](../eslint.config.js#L4) <code>const expoConfig = require(&#x27;eslint-config-expo/flat&#x27;);</code> — Assigns expoConfig from the expression shown. Edits change the value passed to later logic in this scope.
- [6](../eslint.config.js#L6) <code>module.exports = defineConfig([expoConfig, { ignores: [&#x27;dist/*&#x27;] }]);</code> — Assigns exports from the expression shown. Edits change the value passed to later logic in this scope.

## package.json

- [1](../package.json#L1) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [2](../package.json#L2) <code>&quot;name&quot;: &quot;jastipgo&quot;,</code> — Sets project, icon or package name. Changes take effect the next time the corresponding tool loads or builds the project.
- [3](../package.json#L3) <code>&quot;version&quot;: &quot;1.0.0&quot;,</code> — Sets public application version. Changes take effect the next time the corresponding tool loads or builds the project.
- [4](../package.json#L4) <code>&quot;main&quot;: &quot;expo-router/entry&quot;,</code> — Sets JavaScript entry module. Changes take effect the next time the corresponding tool loads or builds the project.
- [5](../package.json#L5) <code>&quot;dependencies&quot;: {</code> — Sets packages installed for the running app. Changes take effect the next time the corresponding tool loads or builds the project.
- [6](../package.json#L6) <code>&quot;@expo/ui&quot;: &quot;~58.0.29&quot;,</code> — Selects the supported version or range for @expo/ui. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [7](../package.json#L7) <code>&quot;@expo/vector-icons&quot;: &quot;^15.0.2&quot;,</code> — Selects the version of the package providing tab icon glyphs. Run the SDK-compatible install command and update the lockfile when changing it.
- [8](../package.json#L8) <code>&quot;@react-native-async-storage/async-storage&quot;: &quot;2.2.0&quot;,</code> — Selects the version of the package providing web sessions, legacy native sessions and pending top-up operations. Run the SDK-compatible install command and update the lockfile when changing it.
- [9](../package.json#L9) <code>&quot;expo&quot;: &quot;~58.0.26&quot;,</code> — Sets root of the Expo project settings. Changes take effect the next time the corresponding tool loads or builds the project.
- [10](../package.json#L10) <code>&quot;expo-constants&quot;: &quot;~58.0.16&quot;,</code> — Selects the supported version or range for expo-constants. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [11](../package.json#L11) <code>&quot;expo-crypto&quot;: &quot;~58.0.8&quot;,</code> — Selects the version of the package providing random operation keys. Run the SDK-compatible install command and update the lockfile when changing it.
- [12](../package.json#L12) <code>&quot;expo-device&quot;: &quot;~58.0.5&quot;,</code> — Selects the supported version or range for expo-device. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [13](../package.json#L13) <code>&quot;expo-font&quot;: &quot;~58.0.12&quot;,</code> — Selects the supported version or range for expo-font. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [14](../package.json#L14) <code>&quot;expo-glass-effect&quot;: &quot;~58.0.5&quot;,</code> — Selects the supported version or range for expo-glass-effect. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [15](../package.json#L15) <code>&quot;expo-image&quot;: &quot;~58.0.18&quot;,</code> — Selects the supported version or range for expo-image. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [16](../package.json#L16) <code>&quot;expo-image-manipulator&quot;: &quot;~58.0.16&quot;,</code> — Selects the version of the package providing client-side image resizing and JPEG encoding. Run the SDK-compatible install command and update the lockfile when changing it.
- [17](../package.json#L17) <code>&quot;expo-image-picker&quot;: &quot;~58.0.10&quot;,</code> — Selects the version of the package providing camera and gallery selection. Run the SDK-compatible install command and update the lockfile when changing it.
- [18](../package.json#L18) <code>&quot;expo-linking&quot;: &quot;~58.0.17&quot;,</code> — Selects the supported version or range for expo-linking. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [19](../package.json#L19) <code>&quot;expo-location&quot;: &quot;~58.0.22&quot;,</code> — Selects the version of the package providing foreground GPS permission and coordinates. Run the SDK-compatible install command and update the lockfile when changing it.
- [20](../package.json#L20) <code>&quot;expo-router&quot;: &quot;~58.0.32&quot;,</code> — Selects the version of the package providing route discovery and navigation. Run the SDK-compatible install command and update the lockfile when changing it.
- [21](../package.json#L21) <code>&quot;expo-secure-store&quot;: &quot;~58.0.3&quot;,</code> — Selects the version of the package providing native encrypted session storage. Run the SDK-compatible install command and update the lockfile when changing it.
- [22](../package.json#L22) <code>&quot;expo-splash-screen&quot;: &quot;~58.0.14&quot;,</code> — Selects the supported version or range for expo-splash-screen. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [23](../package.json#L23) <code>&quot;expo-status-bar&quot;: &quot;~58.0.5&quot;,</code> — Selects the supported version or range for expo-status-bar. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [24](../package.json#L24) <code>&quot;expo-symbols&quot;: &quot;~58.0.5&quot;,</code> — Selects the supported version or range for expo-symbols. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [25](../package.json#L25) <code>&quot;expo-system-ui&quot;: &quot;~58.0.7&quot;,</code> — Selects the supported version or range for expo-system-ui. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [26](../package.json#L26) <code>&quot;expo-web-browser&quot;: &quot;~58.1.0&quot;,</code> — Selects the supported version or range for expo-web-browser. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [27](../package.json#L27) <code>&quot;react&quot;: &quot;19.3.0&quot;,</code> — Selects the version of the package providing component rendering and hooks. Run the SDK-compatible install command and update the lockfile when changing it.
- [28](../package.json#L28) <code>&quot;react-dom&quot;: &quot;19.3.0&quot;,</code> — Selects the version of the package providing browser rendering. Run the SDK-compatible install command and update the lockfile when changing it.
- [29](../package.json#L29) <code>&quot;react-native&quot;: &quot;0.88.1&quot;,</code> — Selects the version of the package providing native UI primitives and platform APIs. Run the SDK-compatible install command and update the lockfile when changing it.
- [30](../package.json#L30) <code>&quot;react-native-gesture-handler&quot;: &quot;~3.3.0&quot;,</code> — Selects the supported version or range for react-native-gesture-handler. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [31](../package.json#L31) <code>&quot;react-native-maps&quot;: &quot;1.29.11&quot;,</code> — Selects the version of the package providing native check-in map and markers. Run the SDK-compatible install command and update the lockfile when changing it.
- [32](../package.json#L32) <code>&quot;react-native-reanimated&quot;: &quot;4.7.1&quot;,</code> — Selects the supported version or range for react-native-reanimated. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [33](../package.json#L33) <code>&quot;react-native-safe-area-context&quot;: &quot;~5.11.1&quot;,</code> — Selects the version of the package providing safe-area insets for headers and tabs. Run the SDK-compatible install command and update the lockfile when changing it.
- [34](../package.json#L34) <code>&quot;react-native-screens&quot;: &quot;~4.30.1&quot;,</code> — Selects the supported version or range for react-native-screens. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [35](../package.json#L35) <code>&quot;react-native-web&quot;: &quot;~0.21.4&quot;,</code> — Selects the version of the package providing browser mappings for React Native UI. Run the SDK-compatible install command and update the lockfile when changing it.
- [36](../package.json#L36) <code>&quot;react-native-worklets&quot;: &quot;0.13.0&quot;</code> — Selects the supported version or range for react-native-worklets. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [37](../package.json#L37) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [38](../package.json#L38) <code>&quot;devDependencies&quot;: {</code> — Sets packages used by build and validation tools. Changes take effect the next time the corresponding tool loads or builds the project.
- [39](../package.json#L39) <code>&quot;@types/react&quot;: &quot;~19.3.0&quot;,</code> — Selects the supported version or range for @types/react. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [40](../package.json#L40) <code>&quot;eslint&quot;: &quot;^9.39.5&quot;,</code> — Selects the supported version or range for eslint. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [41](../package.json#L41) <code>&quot;eslint-config-expo&quot;: &quot;~58.0.4&quot;,</code> — Selects the supported version or range for eslint-config-expo. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [42](../package.json#L42) <code>&quot;typescript&quot;: &quot;~6.0.3&quot;</code> — Selects the supported version or range for typescript. Changing it requires updating the lockfile and rechecking SDK compatibility.
- [43](../package.json#L43) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [44](../package.json#L44) <code>&quot;scripts&quot;: {</code> — Sets commands registered for npm run. Changes take effect the next time the corresponding tool loads or builds the project.
- [45](../package.json#L45) <code>&quot;start&quot;: &quot;expo start&quot;,</code> — Sets the start option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [46](../package.json#L46) <code>&quot;android&quot;: &quot;expo start --android&quot;,</code> — Sets Android-specific settings. Changes take effect the next time the corresponding tool loads or builds the project.
- [47](../package.json#L47) <code>&quot;ios&quot;: &quot;expo start --ios&quot;,</code> — Sets iOS-specific settings. Changes take effect the next time the corresponding tool loads or builds the project.
- [48](../package.json#L48) <code>&quot;web&quot;: &quot;expo start --web&quot;,</code> — Sets web export settings. Changes take effect the next time the corresponding tool loads or builds the project.
- [49](../package.json#L49) <code>&quot;lint&quot;: &quot;expo lint&quot;</code> — Sets the lint option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [50](../package.json#L50) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [51](../package.json#L51) <code>&quot;private&quot;: true</code> — Sets npm publishing guard. Changes take effect the next time the corresponding tool loads or builds the project.
- [52](../package.json#L52) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.

## tsconfig.json

- [1](../tsconfig.json#L1) <code>{</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [2](../tsconfig.json#L2) <code>&quot;extends&quot;: &quot;expo/tsconfig.base&quot;,</code> — Sets base config whose defaults are inherited. Changes take effect the next time the corresponding tool loads or builds the project.
- [3](../tsconfig.json#L3) <code>&quot;compilerOptions&quot;: {</code> — Sets TypeScript checking and resolution settings. Changes take effect the next time the corresponding tool loads or builds the project.
- [4](../tsconfig.json#L4) <code>&quot;strict&quot;: true,</code> — Sets TypeScript strict checks. Changes take effect the next time the corresponding tool loads or builds the project.
- [5](../tsconfig.json#L5) <code>&quot;paths&quot;: {</code> — Sets TypeScript path aliases. Changes take effect the next time the corresponding tool loads or builds the project.
- [6](../tsconfig.json#L6) <code>&quot;@/*&quot;: [</code> — Sets the @/* option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [7](../tsconfig.json#L7) <code>&quot;./src/*&quot;</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [8](../tsconfig.json#L8) <code>],</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [9](../tsconfig.json#L9) <code>&quot;@/assets/*&quot;: [</code> — Sets the @/assets/* option. Keep its value type and spelling compatible with the tool that reads this manifest.
- [10](../tsconfig.json#L10) <code>&quot;./assets/*&quot;</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [11](../tsconfig.json#L11) <code>]</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [12](../tsconfig.json#L12) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [13](../tsconfig.json#L13) <code>},</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [14](../tsconfig.json#L14) <code>&quot;include&quot;: [</code> — Sets files TypeScript includes in the project. Changes take effect the next time the corresponding tool loads or builds the project.
- [15](../tsconfig.json#L15) <code>&quot;**/*.ts&quot;,</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [16](../tsconfig.json#L16) <code>&quot;**/*.tsx&quot;,</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [17](../tsconfig.json#L17) <code>&quot;.expo/types/**/*.ts&quot;,</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [18](../tsconfig.json#L18) <code>&quot;expo-env.d.ts&quot;</code> — Adds this value to the surrounding configuration array. Replace it only with a value the consuming tool recognizes.
- [19](../tsconfig.json#L19) <code>]</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
- [20](../tsconfig.json#L20) <code>}</code> — Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
