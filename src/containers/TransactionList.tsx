import { useState } from "react"
import { type Transaction, transactions } from "../models/transaction"
import { TransactionList } from "../components/TransactionList";
import { Filter, type FilterType } from "../components/Filter";
import { Search } from "../components/Search";
import { SortBy, type Sort, type SortDirection } from "../components/SortBy";
import { Pagination } from "../components/Pagination";

export const TransActionListContainer = () => {
    const [transactionState, setTransactionState] = useState<Transaction[]>(transactions);
    const [searchWord, setSearchWord] = useState("");
    const [sort, setSort] = useState<Sort<Transaction>>({
        value: "recipient",
        sortDirection: 'asc'
    });
    const [pagination, setPagination] = useState<{offset: number, active: number}>({
        active: 0,
        offset: 0,
    });

    const MAX_NUMBER_TRANSACTIONS = 5;

    const searchForRecipient = (recipient: string) => {
        setSearchWord(recipient);
        resetPagination();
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

    const resetPagination = () => {
        setPagination({
            offset: 0,
            active: 0
        });
    }
    const filterTransactionsByType = (value: string) : void  =>  {
          resetPagination();

        if(value === 'all') {
            setTransactionState(transactions)
            return;
        };

        setTransactionState(transactions.filter(t => t.type === value));
    }

    const onSort = (value: keyof Transaction, direction: SortDirection) => {
        resetPagination();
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
   
        const handlePageChange = (index: number) => {
            setPagination({
                active: index,
                offset: index * MAX_NUMBER_TRANSACTIONS
            })
        }

  
    return (
        <div className="w-full max-w-2xl space-y-4">
            <h1>Transaktionen</h1>
            <Search value={searchWord} onChange={searchForRecipient}/>
            <SortBy text="Empfänger" value={'recipient'} onChange={onSort}/>
            <SortBy text="Betrag"  value={'amount'} onChange={onSort}/>
            <Filter items={filters} onChange={filterTransactionsByType}/>
            <TransactionList offset={pagination.offset} items={shownTransactions}/>
            <Pagination onChange={handlePageChange } active={pagination.active} numberOfPages={Math.ceil(shownTransactions.length / MAX_NUMBER_TRANSACTIONS)}/>
        </div>
    )
}