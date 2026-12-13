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

const notifications = [
    {
        id: "1",
        title: "Überweisung ausgeführt",
        message: "Deine Überweisung an Max Mustermann über 120,00 € wurde ausgeführt.",
        type: "success",
        read: false,
        createdAt: "2026-12-13-09:15",
    },
    {
        id: "2",
        title: "Kontostand niedrig",
        message: "Dein Kontostand liegt unter 100,00 €.",
        type: "warning",
        read: false,
        createdAt: "2026-12-12-18:40",
    },
    {
        id: "3",
        title: "Neue Funktion",
        message: "Du kannst Transaktionen jetzt nach Datum sortieren.",
        type: "info",
        read: true,
        createdAt: "2026-12-10-11:05",
    },
];

app.get("/api/notifications", (req, res) => {
    res.json({ data: notifications });
});

app.patch("/api/notifications/:id", (req, res) => {
    const notification = notifications.find(n => n.id === req.params.id);

    if (!notification) {
        return res.status(404).json({ error: "Notification nicht gefunden." });
    }

    const { read } = req.body ?? {};

    if (typeof read !== "boolean") {
        return res.status(400).json({ errors: { read: "read muss true oder false sein." } });
    }

    notification.read = read;

    res.json({ data: notification });
});

app.delete("/api/notifications/:id", (req, res) => {
    const index = notifications.findIndex(n => n.id === req.params.id);

    console.log('****index', index);
    if (index === -1) {
        return res.status(404).json({ error: "Notification nicht gefunden." });
    }

    notifications.splice(index, 1);

    res.status(204).end();
});

const OPERATIONS = ["Sofort", "Termin", "Dauer"];
const IBAN_REGEX = /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/;

app.post("/api/transfers", (req, res) => {
    const { receiver, iban, amount, description, operation } = req.body ?? {};
    const errors = {};

    if (typeof receiver !== "string" || !receiver.trim()) {
        errors.receiver = "Name des Empfängers fehlt.";
    }

    const normalizedIban = typeof iban === "string" ? iban.replace(/\s/g, "").toUpperCase() : "";
    if (!IBAN_REGEX.test(normalizedIban)) {
        errors.iban = "IBAN ist ungültig.";
    }

    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
        errors.amount = "Betrag muss eine Zahl größer 0 sein.";
    }

    if (description !== undefined && typeof description !== "string") {
        errors.description = "Verwendungszweck muss ein Text sein.";
    }

    if (!OPERATIONS.includes(operation)) {
        errors.operation = `Ausführung muss eine von ${OPERATIONS.join(", ")} sein.`;
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({ errors });
    }

    const transaction = {
        id: Math.max(0, ...transactions.map(t => t.id)) + 1,
        recipient: receiver.trim(),
        amount: -Math.round(amount * 100) / 100,
        date: new Date().toISOString().slice(0, 10),
        type: "expense",
    };

    transactions.push(transaction);

    res.status(201).json({
        data: {
            transaction,
            transfer: {
                receiver: transaction.recipient,
                iban: normalizedIban,
                amount: Math.abs(transaction.amount),
                description: description?.trim() ?? "",
                operation,
            },
        },
    });
});

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
