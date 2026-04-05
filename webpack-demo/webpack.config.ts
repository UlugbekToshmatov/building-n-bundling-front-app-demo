import path from "path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import CssMinimizerPlugin from "css-minimizer-webpack-plugin";
import TerserPlugin from "terser-webpack-plugin";
import { Configuration } from "webpack";

// Receives --env production / --env development from the npm script
export default (env: { production?: boolean; development?: boolean }): Configuration => {
  const isProd = !!env.production;

  return {
    // ── Entry ──────────────────────────────────────────────────────────────
    entry: "./src/index.js",

    // ── Target: browser + ES5 ──────────────────────────────────────────────
    target: ["web", "es5"],

    // ── Output ─────────────────────────────────────────────────────────────
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: "bundle.js",
      clean: true,
    },

    // ── Source maps: only in development ───────────────────────────────────
    devtool: isProd ? false : "source-map",

    // ── Loaders ────────────────────────────────────────────────────────────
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

    // ── Plugins ────────────────────────────────────────────────────────────
    plugins: [
      new HtmlWebpackPlugin({
        template: "./src/index.html",
        // Minify HTML in production only
        minify: isProd
          ? {
              collapseWhitespace: true,
              removeComments: true,
            }
          : false,
      }),

      new MiniCssExtractPlugin({ filename: "styles.css" }),
    ],

    // ── Optimization ───────────────────────────────────────────────────────
    optimization: {
      minimize: isProd, // false in dev → no JS/CSS minification
      minimizer: [
        new TerserPlugin(),        // minifies JS
        new CssMinimizerPlugin(),  // minifies CSS
      ],
    },

    // ── Mode ───────────────────────────────────────────────────────────────
    mode: isProd ? "production" : "development",
  };
};