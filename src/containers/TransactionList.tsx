import { useState } from "react"
import { type Transaction, transactions } from "../models/transaction"
import { TransactionList } from "../components/TransactionList";
import { Filter, type FilterType } from "../components/Filter";
import { Search } from "../components/Search";

export const TransActionListContainer = () => {
    const [transactionState, setTransactionState] = useState<Transaction[]>(transactions);
  const [searchWord, setSearchWord] = useState("");

    const searchForRecipient = (recipient: string) => {
        setSearchWord(recipient);
    };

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

    const filteredTransactions = transactionState.filter(t =>
        t.recipient.toLowerCase().includes(searchWord.toLowerCase())
    );


    return (
        <div className="w-full max-w-2xl space-y-4">
            <h1>Transaktionen</h1>
            <Search value={''} onChange={searchForRecipient}/>
            <Filter items={filters} onChange={filterTransactionsByType}/>
            <TransactionList items={filteredTransactions}/>
        </div>
    )
}