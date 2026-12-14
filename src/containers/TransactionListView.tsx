import { useCallback, useMemo, useState } from "react"
import { type Transaction } from "../models/transaction"
import { TransactionList } from "../components/transactions/TransactionList";
import { Filter, type FilterType } from "../components/Filter";
import { Search } from "../components/Search";
import { SortBy, type Sort, type SortDirection } from "../components/SortBy";
import { Pagination } from "../components/Pagination";
import { processTransactions } from "../utils/transactionUtils";

const MAX_NUMBER_TRANSACTIONS = 5;
const FILTERS: FilterType[] = [{
    text: 'Alle',
    value: 'all'
}, {
    text: 'Einnahmen',
    value: 'income'
}, {
    text: 'Ausgaben',
    value: 'expense'
}];

type TransActionListViewProps = {
    transactions: Transaction[];
    isFetching: boolean;
    error: string | null;
    reloadTransactions: () => void;
}

export const TransActionListView = ({ transactions, isFetching, error, reloadTransactions }: TransActionListViewProps) => {
    const [filterType, setFilterType] = useState<string>('all');
    const [searchWord, setSearchWord] = useState("");
    const [sort, setSort] = useState<Sort<Transaction>>({
        value: "date",
        direction: 'desc'
    });
    const [pagination, setPagination] = useState<{ offset: number, active: number }>({
        active: 0,
        offset: 0,
    });


    const searchForRecipient = (recipient: string) => {
        setSearchWord(recipient);
        resetPagination();
    };

    const resetPagination = useCallback(() => {
        setPagination({
            offset: 0,
            active: 0
        });
    }, []);

    const filterTransactionsByType = useCallback((value: string): void => {
        resetPagination();
        setFilterType(value);
    }, [resetPagination])

    const onSort = (value: keyof Transaction, direction: SortDirection) => {
        resetPagination();
        setSort({
            value,
            direction: direction
        });
    }

    const shownTransactions = useMemo(() => {
        return processTransactions(transactions, {
            filter: {
                recipient: searchWord,
                type: {
                    text: '',
                    value: filterType
                },

            },
            sort
        })
    }, [transactions, searchWord, filterType, sort])


    const handlePageChange = (index: number) => {
        setPagination({
            active: index,
            offset: index * MAX_NUMBER_TRANSACTIONS
        })
    }

    return (
        <div className="w-full max-w-2xl space-y-4">
            <Search value={searchWord} onChange={searchForRecipient} />
            <SortBy active={sort.value === 'date'} direction={sort.direction} text="Datum" value={'date'} onChange={onSort} />
            <SortBy defaultDirection={'asc'} active={sort.value === 'recipient'} direction={sort.direction} text="Empfänger" value={'recipient'} onChange={onSort} />
            <SortBy active={sort.value === 'amount'} direction={sort.direction} text="Betrag" value={'amount'} onChange={onSort} />
            <Filter items={FILTERS} onChange={filterTransactionsByType} />
            <TransactionList onReload={reloadTransactions} isFetching={isFetching} error={error} offset={pagination.offset} items={shownTransactions} />
            <Pagination onChange={handlePageChange} active={pagination.active} total={Math.ceil(shownTransactions.length / MAX_NUMBER_TRANSACTIONS)} />
        </div>
    )
}