const path = require("path");

// html插件
var HtmlWebpackPlugin = require("html-webpack-plugin");
var webpack = require("webpack");

const CopyPlugin = require("copy-webpack-plugin");
module.exports = {
  mode: "development",
  entry: {
    home: "./src/index.js",
    login: "./src/login.js",
  },
  output: {
    filename: "[name].[contenthash].js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      title: "工程化改造项目首页",
      template: "./src/index.html",
      filename: "home.html",
      chunks: ["home"],
    }),
    new HtmlWebpackPlugin({
      title: "登录",
      template: "./src/login.html",
      filename: "login.html",
      chunks: ["login"],
    }),
    new webpack.ProvidePlugin({
      $: "jquery",
      jQuery: "jquery",
    }),
    new CopyPlugin({
      patterns: [
        // 例1：把 src/assets/video 整个拷到 dist/video
        { from: "src/img", to: "img" },
      ],
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(png|jpe?g|gif|webp|svg)$/i,
        type: "asset",
        generator: {
          filename: "images/[name].[hash:8][ext]",
        },
        parser: {
          dataUrlCondition: {
            maxSize: 8 * 1024, // 小于 8KB 的图片会转为 base64
          },
        },
      },
    ],
  },
};
