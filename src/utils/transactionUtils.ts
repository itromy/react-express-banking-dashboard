import type { FilterType } from "../components/Filter";
import type { Sort, SortDirection } from "../components/SortBy";
import type { Transaction } from "../models/transaction";

export function sortTransactions(transactions: Transaction[], sort: {
    value: keyof Transaction;
    direction: SortDirection;
}) : Transaction[] {
     return [...transactions].sort((a, b) => {
           const valueA = a[sort.value];
           const valueB = b[sort.value];

            switch(sort.value) {
                case 'amount':
                     return sort.direction === 'asc'
                    ? valueA as number - (valueB as number)
                    : valueB as number - (valueA as number);
                case 'recipient':
                    return  sort.direction === 'asc'
                        ? String(valueA).localeCompare(String(valueB), 'de')
                        : String(valueB).localeCompare(String(valueA), 'de');
                case "date":
                default:
                    return  sort.direction === 'asc'
                        ? a.date.localeCompare(b.date)
                        : b.date.localeCompare(a.date);
            }
    });
}

export function filterTransactionByRecipient(transactions: Transaction[], recipient: string) {
    return transactions.filter(t => t.recipient.toLowerCase().includes(recipient.toLowerCase()));
}

export function filterTransactionByType(transactions: Transaction[], filterType: string) {
    if(filterType === 'all') return transactions;

    return transactions.filter(t => t.type === filterType);
}


export type TransactionCriteria = {
    sort: Sort<Transaction>,
    filter: {
        recipient?: string,
        type: FilterType,
    }
};

export function processTransactions(
  transactions: Transaction[],
  criteria: TransactionCriteria
): Transaction[] {

    let t = transactions;

    if(criteria.filter.recipient) {
        t = filterTransactionByRecipient(transactions, criteria.filter.recipient);
    }
     
    t = filterTransactionByType(t, criteria.filter.type.value)

    return sortTransactions(t, criteria.sort);
}


export function isValidTransaction(value: unknown): value is Transaction {
    if(typeof value !== 'object' || value === null) {
        console.log('Transaction is not an object', value);
        return false;
    }

    const t = value as Record<string, unknown>;

    if(typeof t.date !== 'string' || !t.date) {
        console.log('Date is missing', t)
        return false;
    }

      if (!/^\d{4}-\d{2}-\d{2}$/.test(t.date) || Number.isNaN(new Date(t.date).getTime())) {
        console.log('Invalid date format', t);
        return false;
    }

    if(typeof t.recipient !== 'string' || !t.recipient.trim()) {
        console.log('Missing recipient', t);
        return false;
    }
    if(!(typeof t.amount === 'number')){
        console.log('Wrong Type of Amount', t);
        return false;
    }

    if(!t.amount) {
        console.log('No Amount', t);
        return false;
    };

    if(t.type !== 'income' && t.type !== 'expense'){
        console.log('No valid Transaction Type', t);
        return false;
    }

    return true;
}