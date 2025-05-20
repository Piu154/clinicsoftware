const path = require("path");
const { InjectManifest } = require("workbox-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const webpack = require("webpack");

const isProd = process.env.NODE_ENV === "production";

module.exports = {
  cache: false,
  mode: isProd ? "production" : "development",
  target: "web",
  entry: { main: ["./src/index.js"] },
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: `bundle.[contenthash].${Date.now()}.js`,
    chunkFilename: `chunk.[contenthash].${Date.now()}.js`,
    publicPath: "/",
    clean: true,
  },

  devServer: {
    static: {
      directory: path.resolve(__dirname, "src"),
    },
    historyApiFallback: {
      disableDotRule: true,
      rewrites: [{ from: /.*/, to: "/index.html" }],
    },
    port: 3000,
    open: true,
    hot: true,
  },

  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env", "@babel/preset-react"],
          },
        },
      },
      {
        test: /\.scss$/,
        use: ["style-loader", "css-loader", "sass-loader"],
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.svg$/,
        type: "asset/resource",
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg)$/,
        type: "asset/resource",
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        type: "asset/resource",
      },
    ],
  },

  resolve: {
    extensions: [".js", ".jsx"],
  },

  optimization: {
    splitChunks: {
      chunks: "all",
      maxInitialRequests: Infinity,
      minSize: 0,
    },
  },

  plugins: [
    new webpack.HotModuleReplacementPlugin(),
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      inject: true,
      preload: ["vendors", "main"],
    }),

    // InjectManifest plugin only in production mode
    ...(isProd
      ? [
          new InjectManifest({
            swSrc: "./src/sw.js",
            swDest: "service-worker.js",
            maximumFileSizeToCacheInBytes: 50 * 1024 * 1024, // 50 MB
          }),
        ]
      : []),
  ],
};
