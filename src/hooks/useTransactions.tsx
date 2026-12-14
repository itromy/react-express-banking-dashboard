import { useEffect, useMemo, useRef, useState } from "react"
import { type Transaction } from "../models/transaction"
import { isValidTransaction } from "../utils/transactionUtils";

export const useTransactions = () => {
    const [transactions, setTransactions] = useState<Transaction[]> ([])
    const [isFetching, setIsFetching] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const controllerRef = useRef<AbortController | null>(null);
    const loadTransactions = () => {
        controllerRef.current?.abort();
        const controller = new AbortController();
        controllerRef.current = controller;

        setIsFetching(true);
        setError(null)

        fetch('http://localhost:3000/api/transactions', { signal: controller.signal })
            .then(res => {
                if(!res.ok) {
                    throw new Error("Transaktionen konnten nicht geladen werden.");
                }

                return res.json()
            })
            .then(data => {
                setTransactions(data.data.filter(isValidTransaction))
            })
            .catch((e) => {
                if (e.name === 'AbortError') return;
                setError(e.message);
            })
            .finally(() => {
                if (controllerRef.current === controller) {
                    setIsFetching(false);
                }
            })
    }

    useEffect(() => {
        loadTransactions();
        return () => controllerRef.current?.abort();
    }, [])

    const accountBalance = useMemo(() => {
        let expenses = transactions.filter(t => t.type === 'expense').reduce((acc,current) => Math.abs(acc) + Math.abs(current.amount), 0);
        let income = transactions.filter(t => t.type === 'income').reduce((acc,current) => acc + current.amount, 0);

        return income - expenses;
    }, [transactions])

    return {
        accountBalance,
        transactions,
        isFetching,
        error,
        reloadTransactions: loadTransactions
    }

}
