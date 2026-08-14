module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // other plugins (if any) go before this line
      'react-native-reanimated/plugin' // MUST be last
    ],
  };
};
