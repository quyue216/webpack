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
    entry: resolve(__dirname,"../src/main.js"),
    output: {
      filename: "js/[name].[contenthash].js",
      path: resolve(__dirname, "../dist"),
      clean: true,
      // publicPath: './'              // 非根目录部署时推荐用相对路径
    },
    devServer: {
      static: {
        directory: resolve(__dirname, "../dist"),
      },
      port: 8090,
    },
    plugins: [
      new HtmlWebpackPlugin({
        title: "spa应用",
        template: resolve(__dirname, "../public/index.html"),
        filename: "index.html",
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
