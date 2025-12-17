const HtmlWebpackPlugin = require("html-webpack-plugin");
// vueLoader配置
const  VueLoaderPlugin = require('vue-loader').VueLoaderPlugin

const path = require("path");

// webpack地址解析
function resolve(...rest) {
  return path.resolve(...rest);
}

module.exports = () => {
  return {
    mode: "development",
    entry: {
      home: resolve(__dirname, "../src/main.js"), //object可以配置多入口
    },
    output: {
      filename: "js/[name].[contenthash].js",
      path: resolve(__dirname, "../dist"),
      clean: true,
    },
    devServer: {
      static: {
        directory: resolve(__dirname, "../dist"),
      },
      port: 8090,
    },
    plugins: [
      new HtmlWebpackPlugin({
        title: "首页升级为vue",
        template: resolve(__dirname, "../public/index.html"),
        filename: "home.html",
        chunks: ["home"],
      }),
      new VueLoaderPlugin()
    ],
    module:{
        rules:[
            {
              test:/\.vue$/,
              use:"vue-loader",
            }
        ]
    }
  };
};
