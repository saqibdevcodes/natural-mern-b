import express from "express";

const app = express();
import router from "./routes/index.ts";

app.use(express.json());
// api v1 routes
app.use("/api", router);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
