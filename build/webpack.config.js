const path = require("path");

// html插件
var HtmlWebpackPlugin = require("html-webpack-plugin");
var webpack = require("webpack");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CopyPlugin = require("copy-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = {
  mode: "development",
  entry: {
    home: path.resolve(__dirname,"../src/index.js"),
    login: path.resolve(__dirname,"../src/login.js"),
  },
  output: {
    filename: "js/[name].[contenthash].js",
    path: path.resolve(__dirname, "../dist"),
    clean: true,
  },
  devServer: {
    static: {
      directory: path.join(__dirname, "../dist"),
    },
    // compress: true,
    port: 8090,
  },
  plugins: [
    new HtmlWebpackPlugin({
      title: "工程化改造项目首页",
      template: path.resolve(__dirname,"../src/index.html"),
      filename: "home.html",
      chunks: ["home"],
    }),
    new HtmlWebpackPlugin({
      title: "登录",
      template: path.resolve(__dirname,"../src/login.html"),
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
        { from: path.resolve(__dirname,"../src/img"), to: "img" },
      ],
    }),
    new MiniCssExtractPlugin({
      filename: "css/[name].[contenthash].css",
      chunkFilename: "css/[name].[contenthash].css",
    }),
    // new MiniCssExtractPlugin(),
  ],
  optimization: {
    /*  minimize: true,
    minimizer: [
      new TerserPlugin({
        // 这里写你的自定义配置
        terserOptions: {
          compress: {
            drop_console: true,
          },
        },
      }),
      new CssMinimizerPlugin(),
    ], */
    splitChunks: {
      chunks: "all",
      name: "common",
      minSize: 1024 * 30,
      cacheGroups:{
        jquery:{
          test:/jquery/,
          name:'jquery',
          chunks:'all',
        },
        'lodash-es':{
          test:/lodash-es/,
          name:"lodash-es",
          chunks:'all'
        }
      }
    },
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader"],
      },
      {
        test:/\.ejs/,
        type: 'asset/source',
      },
      {
        test: /\.(png|jpe?g|gif|webp|svg)$/i,
        type: "asset",
        generator: {
          filename: "img/[name].[hash:8][ext]",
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
