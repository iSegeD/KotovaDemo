import app from "./app.js";
import { getEnv } from "./lib/env.js";

const env = getEnv();

app.listen(env.PORT, () => {
  console.log(`Server is running on port ${env.PORT}`);
});