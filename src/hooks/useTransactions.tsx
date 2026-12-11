import { useEffect, useState } from "react"
import { type Transaction } from "../models/transaction"

export const useTransactions = () => {
    const [transactions, setTransactions] = useState<Transaction[]> ([])
    const [isFetching, setIsFetching] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadTransactions();
    }, [])

    const loadTransactions = () => {
        setIsFetching(true);
        setError(null)

        fetch('http://localhost:3000/api/transactions')
            .then(res => {
                if(!res.ok) {
                    throw new Error("Transaktionen konnten nicht geladen werden.");   
                }

                return res.json()
            })
            .then(data => {
                console.log(data.data)
                setTransactions(data.data)
            })
            .catch((e) => {
                setError(e.message);
            })
            .finally(() => {
                setIsFetching(false);
            })
    } 


    return {
        transactions,
        isFetching,
        error,
        reloadTransactions: loadTransactions
    }

}