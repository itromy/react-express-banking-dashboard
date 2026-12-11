import { useState } from "react"
import { type Transaction, transactions } from "../models/transaction"
import { TransactionList } from "../components/TransactionList";
import { Filter, type FilterType } from "../components/Filter";
import { Search } from "../components/Search";
import { SortBy, type SortByProps, type SortDirection } from "../components/SortBy";

export const TransActionListContainer = () => {
    const [transactionState, setTransactionState] = useState<Transaction[]>(transactions);
    const [searchWord, setSearchWord] = useState("");
    const [sort, setSort] = useState<SortByProps>({
        value: "recipient",
        sortDirection: 'asc'
    });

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

    const onSort = (value: string, direction: SortDirection) => {
        setSort({
            value,
            sortDirection: direction
        });
    }

      const shownTransactions = transactionState
        .filter(t =>
            t.recipient.toLowerCase().includes(searchWord.toLowerCase())
        )
        .sort((a, b) => {
            const valueA = a[sort.value];
            const valueB = b[sort.value];

            if (typeof valueA === 'number' && typeof valueB === 'number') {
                return sort.sortDirection === 'asc'
                    ? valueA - valueB
                    : valueB - valueA;
            }

            return sort.sortDirection === 'asc'
                ? String(valueA).localeCompare(String(valueB), 'de')
                : String(valueB).localeCompare(String(valueA), 'de');
        });
   
  
    return (
        <div className="w-full max-w-2xl space-y-4">
            <h1>Transaktionen</h1>
            <Search value={searchWord} onChange={searchForRecipient}/>
            <SortBy value="Empfänger" onChange={(dir) => onSort('recipient', dir) }/>
            <SortBy value="Amount"  onChange={(dir) => onSort('amount', dir) }/>
            <Filter items={filters} onChange={filterTransactionsByType}/>
            <TransactionList items={shownTransactions}/>
        </div>
    )
}