import "dotenv/config";
import express from "express";
import rootRouter from "./routes/index.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.use("/api", rootRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});