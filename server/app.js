import express from "express";
import cors from "cors";
import { transactions } from "./data.ts";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/api/transactions", (req, res) => {
    setTimeout(() => {
          res.json({ data: transactions });
    }, 3000)
});

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
