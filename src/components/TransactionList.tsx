import type { Transaction } from "../models/transaction"

const typeLabel: Record<Transaction["type"], string> = {
    income: "Einnahme",
    expense: "Ausgabe",
}

export const TransactionList = ({ items, offset = 0, pageSize = 5, isFetching = false, error = null, onReload }: { items: Transaction[], offset?: number; pageSize?: number, isFetching: boolean, error: null | string, onReload?: () => void }) => {

    function renderItem(item: Transaction) {

        if (!item.recipient || !Number.isFinite(item.amount) || !['income', 'expense'].includes(item.type)) {
            return;
        }

        const amount = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", signDisplay: "always" }).format(item.amount);
        const date = new Intl.DateTimeFormat("de-DE").format(new Date(item.date));
        const isIncome = item.type === "income";

        return (
            <li
                key={item.id}
                className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-slate-50"
            >
                <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        isIncome ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                    }`}
                >
                    {item.recipient.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-slate-900">{item.recipient}</p>
                    <p className="text-sm text-slate-500">{date}</p>
                </div>

                <span
                    className={`hidden rounded-full px-2.5 py-0.5 text-xs font-medium sm:inline-block ${
                        isIncome ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                    }`}
                >
                    {typeLabel[item.type]}
                </span>

                <span
                    className={`w-28 text-right font-semibold tabular-nums ${
                        isIncome ? "text-emerald-600" : "text-slate-900"
                    }`}
                >
                    {amount}
                </span>
            </li>)
    }


    const renderContent = () => {
        let text;

        if(isFetching) text = 'Laden der Transaktionen...';

    
        if(error)  text = 'Fehler beim Laden.';

        if(items.length === 0 && isFetching === false && !error) text = 'Keine Transaktionen vorhanden.';

        if(!!text) {
        return (
                    <div className="w-full max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
                        {text}
                        {error ? <button onClick={onReload}>Neu Laden</button> : null}
                    </div>
                )
        }

        return (
               <ul className="divide-y divide-slate-100">
                {items.slice(offset, offset + pageSize).map(renderItem)}
            </ul>
        )
      
    }

    return (
        <section className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <h2 className="text-lg font-semibold text-slate-900">Transaktionen</h2>
                <span className="text-sm text-slate-500">{items.length} Einträge</span>
            </header>
            {renderContent()}
        </section>
    )
}
