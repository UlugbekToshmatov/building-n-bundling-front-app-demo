const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
  // Entry point
  entry: "./src/index.js",

  // Output to dist/
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    clean: true,
  },

  // Source maps
  devtool: "source-map",

  module: {
    rules: [
      // JS & TS → ES5
      {
        test: /\.(js|ts)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env", "@babel/preset-typescript"],
          },
        },
      },

      // SCSS → extracted CSS file
      {
        test: /\.scss$/,
        use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
      },

      // Images
      {
        test: /\.(png|jpg|gif|svg)$/,
        type: "asset/resource",
      },
    ],
  },

  plugins: [
    // Processes HTML and injects <script> and <link> tags automatically
    new HtmlWebpackPlugin({ template: "./src/index.html" }),

    // Extracts CSS into a separate file
    new MiniCssExtractPlugin({ filename: "styles.css" }),
  ],

  // Minifies JS and CSS
  mode: "production",
};