import { useState } from "react"
import { type Transaction, transactions } from "../models/transaction"
import { TransactionList } from "../components/TransactionList";
import { Filter, type FilterType } from "../components/Filter";

export const TransActionListContainer = () => {
    const [transactionState, setTransactionState] = useState<Transaction[]>(transactions);


    const filters: FilterType[] = [{
        text: 'Alle',
        value: 'all'
    }, {
        text: 'Einnahmen',
        value: 'income'
    }, {
        text: 'Ausgaben',
        value: 'expense'
    }]


    const filterTransactionsByType = (value: string) : void  =>  {
        if(value === 'all') {
            setTransactionState(transactions)
            return;
        };

         setTransactionState(transactions.filter(t => t.type === value));
    }


    return (
        <div className="w-full max-w-2xl space-y-4">
            <h1>Transaktionen</h1>
            <Filter items={filters} onChange={filterTransactionsByType}/>
            <TransactionList items={transactionState}/>
        </div>
    )
}