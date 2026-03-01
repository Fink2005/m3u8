import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3001;

app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/videos", express.static(path.join(__dirname, "videos")));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
