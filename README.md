# ExpoModulesCore Swift 6.2 Reproduction

This is a minimal Expo SDK 57 project that reproduces the iOS compiler error:

```text
EventEmitter.swift:52:17: error: sending 'emitter' risks causing data races
EventEmitter.swift:79:17: error: sending 'emitter' risks causing data races
```

## Reproduce

```sh
pnpm install
pnpm pod-install
pnpm build:expo-modules-core
```

The full app scheme fails with the same underlying compiler error:

```sh
pnpm build:ios
```

The generated `ios/` project is included intentionally. Its `Podfile.properties.json` sets
`EXPO_USE_PRECOMPILED_MODULES` to `false` so CocoaPods builds `expo-modules-core` from source.

Expected: `ExpoModulesCore` builds successfully.

Actual with Xcode 26.3 / Swift 6.2.4: the build fails in `expo-modules-core@57.0.2/ios/Core/Events/EventEmitter.swift`.
