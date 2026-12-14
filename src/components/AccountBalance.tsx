type AccountBalanceProps = {
    balance: number;
    isFetching?: boolean;
}

const formatter = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

export const AccountBalance = ({ balance, isFetching }: AccountBalanceProps) => {
    return (
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-medium text-slate-500">Kontostand</p>
            <p className={`mt-1 text-3xl font-semibold tabular-nums ${balance < 0 ? "text-rose-600" : "text-slate-900"}`}>
                {isFetching ? "…" : formatter.format(balance)}
            </p>
        </div>
    )
};
