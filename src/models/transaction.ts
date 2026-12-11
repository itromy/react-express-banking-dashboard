
export type Transaction = {
  id: number;
  recipient: string;
  amount: number;
  date: string;
  type: "income" | "expense";
};
