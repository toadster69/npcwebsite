const path = require("path");
const { ProvidePlugin } = require("webpack");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const Dotenv = require("dotenv-webpack");

module.exports = {
  mode: "development",
  entry: "./src/index.js",
  output: {
    path: path.join(__dirname, "/build"),
    filename: "bundle.js",
    publicPath: "/",
  },

  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: ["babel-loader"],
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(scss|sass)$/,
        use: ["style-loader", "css-loader", "sass-loader"],
      },
      {
        test: /\.(eot|woff|woff2|ttf|svg)$/,
        use: {
          loader: "file-loader",
          options: {
            name: "[name].[hash].[ext]",
            outputPath: "fonts/",
          },
        },
      },
      {
        test: /\.(png|jpg|jpeg|gif)$/,
        exclude: /npc-member/, // Exclude the npc-member folder from this rule
        use: {
          loader: "file-loader",
          options: {
            name: "[name].[hash].[ext]",
            outputPath: "images/",
            publicPath: "/images/", // Đảm bảo rằng đường dẫn trong mã nguồn sẽ là /images/
          },
        },
      },
      {
        test: /\.(png|jpg|jpeg|gif)$/,
        include: /npc-member/, // Only include files from the npc-member folder
        use: {
          loader: "file-loader",
          options: {
            name: "[name].[hash].[ext]",
            outputPath: "npc-member/", // Output to the npc-member folder
            publicPath: "/npc-member/", // Public path for npc-member
          },
        },
      },
      {
        test: /\.(mp4)$/,
        use: {
          loader: "file-loader",
          options: {
            name: "[name].[hash].[ext]",
            outputPath: "videos/", // Thư mục chứa video
          },
        },
      },
      {
        test: /\.(mp3)$/,
        use: {
          loader: "file-loader",
          options: {
            name: "[name].[hash].[ext]",
            outputPath: "audio/", // Directory to save audio files
          },
        },
      },
      {
        test: /\.mjs$/,
        include: /node_modules/,
        type: "javascript/auto",
      },
    ],
  },
  resolve: {
    extensions: [".js", ".jsx", ".json"],
  },
  plugins: [
    new ProvidePlugin({
      $: "jquery",
      jQuery: "jquery",
      "window.jQuery": "jquery",
    }),
    new ProvidePlugin({
      React: "react",
    }),
    new HtmlWebpackPlugin({
      template: "public/index.html",
      filename: "index.html",
    }),
    new Dotenv({
      path: './.env', // Vị trí của file .env
      safe: false, // Nếu muốn sử dụng .env.example để xác nhận cấu trúc
    }),
  ],
  devServer: {
    host: "localhost",
    port: 3000,
    historyApiFallback: true,
    static: path.join(__dirname, "public"),
    open: true,
    allowedHosts: "all",
    hot: true,
  },
};
