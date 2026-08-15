import { createApp } from "./src/app.js";

const PORT = process.env.PORT || 3000;

const app = createApp();

app.listen(PORT, () => {
  console.log(`node-api listening on port ${PORT}`);
});
