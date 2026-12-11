

export type Transaction = {
  id: number;
  recipient: string;
  amount: number;
  date: string;
  type: "income" | "expense";
};

// Absichtlich ungültige Einträge zum Testen der Validierung
const invalidTransactions = [
  // Ungültiges Datum → RangeError in Intl.DateTimeFormat
  { id: 40, recipient: "Ungültiges Datum", amount: -10, date: "abc", type: "expense" },
  // Deutsches Datumsformat → ebenfalls Invalid Date
  { id: 41, recipient: "Deutsches Datum", amount: -20, date: "10.12.2026", type: "expense" },
  // Leerer Empfänger
  { id: 42, recipient: "", amount: -15, date: "2026-12-01", type: "expense" },
  // Empfänger fehlt komplett
  { id: 43, amount: -25, date: "2026-12-01", type: "expense" },
  // Betrag als String
  { id: 44, recipient: "Betrag als String", amount: "12,50", date: "2026-12-01", type: "expense" },
  // Betrag null
  { id: 45, recipient: "Betrag null", amount: null, date: "2026-12-01", type: "expense" },
  // Unbekannter Typ
  { id: 46, recipient: "Unbekannter Typ", amount: 100, date: "2026-12-01", type: "transfer" },
  // Datum fehlt
  { id: 47, recipient: "Datum fehlt", amount: -5, type: "expense" },
] as unknown as Transaction[];

export const transactions: Transaction[] = [
  ...invalidTransactions,
  {
    id: 1,
    recipient: "Spotify",
    amount: -10.99,
    date: "2026-12-10",
    type: "expense",
  },
  {
    id: 2,
    recipient: "Gehalt",
    amount: 3500,
    date: "2026-12-09",
    type: "income",
  },
  {
    id: 3,
    recipient: "REWE",
    amount: -54.20,
    date: "2026-12-08",
    type: "expense",
  },
  {
    id: 4,
    recipient: "Amazon",
    amount: -89.90,
    date: "2026-12-07",
    type: "expense",
  },
  {
    id: 5,
    recipient: "Freelancer GmbH",
    amount: 650,
    date: "2026-12-06",
    type: "income",
  },
  {
    id: 6,
    recipient: "Netflix",
    amount: -13.99,
    date: "2026-12-05",
    type: "expense",
  },
  {
    id: 7,
    recipient: "Deutsche Bahn",
    amount: -49.00,
    date: "2026-12-04",
    type: "expense",
  },
  {
    id: 8,
    recipient: "Lidl",
    amount: -32.75,
    date: "2026-12-04",
    type: "expense",
  },
  {
    id: 9,
    recipient: "Stadtwerke",
    amount: -78.00,
    date: "2026-12-03",
    type: "expense",
  },
  {
    id: 10,
    recipient: "Vermietung Müller",
    amount: -1150.00,
    date: "2026-12-01",
    type: "expense",
  },
  {
    id: 11,
    recipient: "Kindergeld",
    amount: 255,
    date: "2026-12-01",
    type: "income",
  },
  {
    id: 12,
    recipient: "Telekom",
    amount: -39.95,
    date: "2026-11-30",
    type: "expense",
  },
  {
    id: 13,
    recipient: "Edeka",
    amount: -67.40,
    date: "2026-11-29",
    type: "expense",
  },
  {
    id: 14,
    recipient: "Zalando",
    amount: -119.90,
    date: "2026-11-28",
    type: "expense",
  },
  {
    id: 15,
    recipient: "Zalando Rückerstattung",
    amount: 59.95,
    date: "2026-11-27",
    type: "income",
  },
  {
    id: 16,
    recipient: "Aral Tankstelle",
    amount: -72.30,
    date: "2026-11-26",
    type: "expense",
  },
  {
    id: 17,
    recipient: "dm Drogerie",
    amount: -18.65,
    date: "2026-11-25",
    type: "expense",
  },
  {
    id: 18,
    recipient: "Gehalt",
    amount: 3500,
    date: "2026-11-25",
    type: "income",
  },
  {
    id: 19,
    recipient: "Fitnessstudio",
    amount: -29.90,
    date: "2026-11-24",
    type: "expense",
  },
  {
    id: 20,
    recipient: "IKEA",
    amount: -245.00,
    date: "2026-11-22",
    type: "expense",
  },
  {
    id: 21,
    recipient: "Kleinanzeigen Verkauf",
    amount: 80,
    date: "2026-11-21",
    type: "income",
  },
  {
    id: 22,
    recipient: "Apotheke",
    amount: -12.49,
    date: "2026-11-20",
    type: "expense",
  },
  {
    id: 23,
    recipient: "Lieferando",
    amount: -27.80,
    date: "2026-11-19",
    type: "expense",
  },
  {
    id: 24,
    recipient: "HUK Versicherung",
    amount: -54.12,
    date: "2026-11-15",
    type: "expense",
  },
  {
    id: 25,
    recipient: "Freelancer GmbH",
    amount: 1200,
    date: "2026-11-14",
    type: "income",
  },
  {
    id: 26,
    recipient: "Spotify",
    amount: -10.99,
    date: "2026-11-10",
    type: "expense",
  },
  {
    id: 27,
    recipient: "Steuererstattung",
    amount: 412.37,
    date: "2026-11-08",
    type: "income",
  },
  {
    id: 28,
    recipient: "REWE",
    amount: -43.15,
    date: "2026-11-07",
    type: "expense",
  },
  {
    id: 29,
    recipient: "Kino",
    amount: -24.00,
    date: "2026-11-05",
    type: "expense",
  },
  {
    id: 30,
    recipient: "Zinsen Tagesgeld",
    amount: 8.42,
    date: "2026-11-01",
    type: "income",
  },
    {
    id: 31,
    recipient: "Bäcker",
    amount: -6.80,
    date: "2026-10-31",
    type: "expense",
  },
  {
    id: 32,
    recipient: "Bonus",
    amount: 300,
    date: "2026-10-30",
    type: "income",
  },
  {
    id: 33,
    recipient: "ÖPNV",
    amount: -49.00,
    date: "2026-10-28",
    type: "expense",
  },
  {
    id: 34,
    recipient: "Amazon",
    amount: -12.99,
    date: "2026-12-02",
    type: "expense",
  },
  {
    id: 35,
    recipient: "Amazon",
    amount: -249.00,
    date: "2026-11-23",
    type: "expense",
  },
  {
    id: 36,
    recipient: "Amazon",
    amount: -34.50,
    date: "2026-11-18",
    type: "expense",
  },
  {
    id: 37,
    recipient: "Amazon",
    amount: -5.49,
    date: "2026-11-12",
    type: "expense",
  },
  {
    id: 38,
    recipient: "Amazon",
    amount: 34.50,
    date: "2026-11-20",
    type: "income",
  },
  {
    id: 39,
    recipient: "Amazon",
    amount: -1299.00,
    date: "2026-10-29",
    type: "expense",
  },
];
