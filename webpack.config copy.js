const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

module.exports = {
  mode: 'development', // Change to "production" for production builds
  entry: './src/index.js', // Main entry file
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.[contenthash].js',
    publicPath: '/',
  },
  devServer: {
    static: {
      directory: path.resolve(__dirname, 'public'),
    },
    historyApiFallback: true, // Ensures React Router works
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
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
          },
        },
      },
      {
        test: /\.scss$/,
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
      {
        test: /\.css$/, // Handle CSS files
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.svg$/,
        type: 'asset/resource', // Webpack will copy the file and return the path
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg)$/, // Handle images
        type: 'asset/resource',
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/, // Handle fonts
        type: 'asset/resource',
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  plugins: [
    new CleanWebpackPlugin(), // Cleans old build files
    new HtmlWebpackPlugin({
      template: './public/index.html', // Use React's index.html
    }),
  ],
};
