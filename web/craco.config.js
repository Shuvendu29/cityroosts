const path = require('path');

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Exclude problematic files from compilation
      webpackConfig.module.rules.push({
        test: /HomeClean\.tsx$|HomePageNew\.tsx$|LoginPageClean\.tsx$|LoginPageFixed\.tsx$|LoginPageNew\.tsx$/,
        use: 'null-loader'
      });

      // Add ignore plugin to completely ignore these files
      const webpack = require('webpack');
      webpackConfig.plugins.push(
        new webpack.IgnorePlugin({
          resourceRegExp: /HomeClean\.tsx$|HomePageNew\.tsx$|LoginPageClean\.tsx$|LoginPageFixed\.tsx$|LoginPageNew\.tsx$/,
        })
      );

      return webpackConfig;
    },
  },
};
