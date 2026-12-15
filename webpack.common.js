import path from "node:path";

export default {
    entry: "./src/index.html",

    output: {
        module: true,
        path: path.resolve(import.meta.dirname, "dist"),
        clean: true,
    },

    experiments: {
        outputModule: true,
        html: true,
    },

    devtool: "eval-source-map",

    devServer: {
        watchFiles: ["./src/index.html"],
    },

    module: {
        rules: [
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: "asset/resource",
            },
        ],
    },
};