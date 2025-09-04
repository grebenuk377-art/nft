import vituum from "vituum";
import pug from "@vituum/vite-plugin-pug";

export default {
  plugins: [
    vituum(),
    pug({
      data: "./src/data.json",
      root: "./src/",
    }),
  ],
};
