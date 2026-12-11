import type { FilterType } from "../components/Filter";
import type { SortDirection } from "../components/SortBy";
import type { Transaction } from "../models/transaction";

export function sortTransactions(transactions: Transaction[], sort: {
    value: keyof Transaction;
    direction: SortDirection;
}) : Transaction[] {
     return transactions.sort((a, b) => {
            const valueA = a[sort.value];
            const valueB = b[sort.value];

            if (typeof valueA === 'number' && typeof valueB === 'number') {
                return sort.direction === 'asc'
                    ? valueA - valueB
                    : valueB - valueA;
            }

            return sort.direction === 'asc'
                ? String(valueA).localeCompare(String(valueB), 'de')
                : String(valueB).localeCompare(String(valueA), 'de'); 
    });
}

export function filterTransactionByRecipient(transactions: Transaction[], recipient: string) {
    return transactions.filter(t => t.recipient.toLowerCase().includes(recipient.toLowerCase()));
}

export function filterTransactionByType(transactions: Transaction[], filterType: string) {
    if(filterType === 'all') return transactions;

    return transactions.filter(t => t.type === filterType);
}