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
                {items.slice(offset, offset + pageSize).map((item) => <TransactionItem key={item.id} item={item} />)}
            </ul>
        );
    }

    return (
        <section className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <h2 className="text-lg font-semibold text-slate-900">Transaktionen</h2>
                <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-500">{items.length} Einträge</span>
                    <button
                        onClick={onReload}
                        disabled={isFetching}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`size-4 ${isFetching ? "animate-spin" : ""}`}
                        >
                            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                            <path d="M21 3v6h-6" />
                        </svg>
                        Neu laden
                    </button>
                </div>
            </header>
            {renderContent()}
        </section>
    )
}
