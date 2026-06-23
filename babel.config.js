module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
      // Reanimated 4 ships its Babel plugin from react-native-worklets.
      // It MUST be the last plugin in the list.
      "react-native-worklets/plugin",
    ],
  };
};
