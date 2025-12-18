const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
// vueLoader配置
const VueLoaderPlugin = require("vue-loader").VueLoaderPlugin;

const path = require("path");
const { ProvidePlugin } = require("webpack");

// webpack地址解析
function resolve(...rest) {
  return path.resolve(...rest);
}

module.exports = () => {
  return {
    mode: "development",
    entry: {
      home: resolve(__dirname, "../src/index.js"), //object可以配置多入口
      login: resolve(__dirname, "../src/login.js"),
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
      new HtmlWebpackPlugin({
        title: "登录升级为vue",
        template: resolve(__dirname, "../public/index.html"),
        filename: "login.html",
        chunks: ["login"],
      }),
      new ProvidePlugin({
        $: "jquery",
        jQuery: "jquery",
      }),
      new VueLoaderPlugin(),
      new MiniCssExtractPlugin(),
    ],
    module: {
      rules: [
        {
          test: /\.vue$/,
          use: "vue-loader",
        },
        /* {
          test: /\.ejs/,
          type: "asset/source",
        }, */
        {
          test: /\.css$/,
          use: [MiniCssExtractPlugin.loader, "css-loader"],
        },
        {
          test: /\.(png|jpe?g|gif|webp|svg)$/i,
          type: "asset",
          generator: {
            filename: "img/[name].[hash:8][ext]",
          },
          parser: {
            dataUrlCondition: {
              maxSize: 8 * 1024,
            },
          },
        },
      ],
    },
    resolve: {
      alias: {
        "@": resolve(__dirname, "../src"), // 指向 src  路径别名
      },
    },
  };
};
