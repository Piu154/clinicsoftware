const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

module.exports = {
  cache: false,
  mode: "development", // Change to "production" for production builds
  entry: "./src/index.js", // Main entry file
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: `bundle.[contenthash].${Date.now()}.js`,
    chunkFilename: `chunk.[contenthash].${Date.now()}.js`,
    publicPath: "/",
    clean: true,
  },

  devServer: {
    static: {
      directory: path.resolve(__dirname, "public"),
    },
    historyApiFallback: {
      disableDotRule: true,
      rewrites: [{ from: /.*/, to: "/index.html" }],
    },
    port: 3000, // Change if needed
    open: true, // Opens browser automatically
    hot: true, // Enables Hot Module Replacement
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, // Handle JavaScript & JSX files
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
        test: /\.css$/, // Handle CSS files
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.svg$/,
        type: "asset/resource", // Webpack will copy the file and return the path
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg)$/, // Handle images
        type: "asset/resource",
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/, // Handle fonts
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
    new CleanWebpackPlugin(), // Cleans old build files
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      inject: true,
      preload: ["vendors", "main"],
    }),
  ],
};
