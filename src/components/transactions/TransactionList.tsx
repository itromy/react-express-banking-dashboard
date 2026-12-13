import type { Transaction } from "../../models/transaction"
import { TransactionItem } from "./TransactionListItem";

export const TransactionList = ({ items, offset = 0, pageSize = 5, isFetching = false, error = null, onReload }: { items: Transaction[], offset?: number; pageSize?: number, isFetching: boolean, error: null | string, onReload?: () => void }) => {
    const renderContent = () => {
        let text;

        if (isFetching) text = 'Laden der Transaktionen...';

        if (error) text = 'Fehler beim Laden.';

        if (items.length === 0 && isFetching === false && !error) text = 'Keine Transaktionen vorhanden.';

        if (!!text) {

            return (
                <div className="w-full max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
                    {text}
                    {error ? <button onClick={onReload}>Neu Laden</button> : null}
                </div>
            )
        }

        return (
            <ul className="divide-y divide-slate-100">
                {items.slice(offset, offset + pageSize).map((item) => <TransactionItem item={item} />)}
            </ul>
        );
    }

    return (
        <section className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <h2 className="text-lg font-semibold text-slate-900">Transaktionen</h2>
                <span className="text-sm text-slate-500">{items.length} Einträge</span>
                <button onClick={onReload}>Reload</button>
            </header>
            {renderContent()}
        </section>
    )
}
