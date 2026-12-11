
export type Transaction = {
  id: number;
  recipient: string;
  amount: number;
  date: string;
  type: "income" | "expense";
};

export const transactions: Transaction[] = [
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
];
