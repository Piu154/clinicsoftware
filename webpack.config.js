const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

const isDev = process.env.NODE_ENV !== "production";
const version = process.env.BUILD_VERSION || "v1";
console.log("NODE_ENV =", process.env.NODE_ENV);
module.exports = {
  mode: isDev ? "development" : "production",
  target: "web",
  devtool: isDev ? "eval-source-map" : "hidden-source-map",
  entry: {
    main: "./src/index.js",
  },

  output: {
    path: path.resolve(__dirname, `dist/builds/${version}`),

    filename: isDev ? "bundle.[name].js" : "bundle.[contenthash].js",

    chunkFilename: isDev ? "chunk.[name].js" : "chunk.[contenthash].js",

    publicPath: isDev ? "/" : `/builds/${version}/`,

    clean: false,
    chunkLoadTimeout: 30000,
  },

  devServer: {
    static: {
      directory: path.resolve(__dirname, "public"),
    },
    historyApiFallback: true,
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
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      inject: true,
    }),
  ],
};
