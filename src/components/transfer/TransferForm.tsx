
import { useTransfer } from "../../hooks/useTransfer";

type TransferFormProps = {
}

export type TransferFormState = {
    receiver: string;
    iban: string;
    amount: number;
    description?: string;
    operation: 'Sofort' | 'Termin' | 'Dauer';
}

const fieldsetClass = "space-y-4 rounded-xl p-4 ring-1 ring-slate-200";
const legendClass = "px-1 text-sm font-semibold text-slate-900";
const labelClass = "flex flex-col gap-1.5 text-sm font-medium text-slate-700";
const inputClass = "w-full rounded-xl bg-white px-4 py-2 text-sm text-slate-900 shadow-sm ring-1 ring-slate-200 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-slate-400";
const inputErrorClass = "ring-rose-400! focus:ring-rose-500!";
const errorTextClass = "text-xs font-normal text-rose-600";
const readOnlyInputClass = "w-full rounded-xl bg-slate-50 px-4 py-2 text-sm text-slate-500 ring-1 ring-slate-200 outline-none";

export const TransferForm = ({}: TransferFormProps) => {
    const {transferState, setTarnsferState, isFetching, error, isSuccess, transferMoney} = useTransfer();

    const {receiver, iban, amount, operation} = transferState;

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target; 

        setTarnsferState(prev => ({
            ...prev,
            [name] : value
        }))
    };
    return (
        <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            {
                isFetching && <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-2xl bg-white/70 backdrop-blur-sm">
                    <span className="size-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
                    <span className="text-sm font-medium text-slate-700">Sendern der Daten...</span>
                </div>
            }
            {
                Object.keys(error).length > 0 && <div className="mx-6 mt-6 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 ring-1 ring-rose-200">Es ist ein Fehler aufgetreten</div>
            }
            {
                isSuccess && <div className="mx-6 mt-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 ring-1 ring-emerald-200">Überweisung war erfolgreich</div>
            }
            
            <h2 className="border-b border-slate-200 px-6 py-4 text-lg font-semibold text-slate-900">Neue Überweisung</h2>
            <div className="px-6 pt-6">
                <button
                    type="button"
                    className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-slate-50 hover:text-slate-900"
                    onClick={() => setTarnsferState({
                        receiver: 'Max Mustermann',
                        iban: 'DE89 3704 0044 0532 0130 00',
                        amount: 42.5,
                        description: 'Miete Dezember',
                        operation: 'Sofort'
                    })}>
                    Testdaten einfügen
                </button>
            </div>
            <form className="space-y-6 p-6" onSubmit={(e) => e.preventDefault()}>
                <fieldset className={fieldsetClass}>
                    <legend className={legendClass}>Sender</legend>
                    <label className={labelClass}>Von Konto
                        <input className={readOnlyInputClass} type="text" readOnly={true} value="Girokonto · DE12 5001 0517 0648 4898 90" />
                    </label>
                    <label className={labelClass}>
                        <input className={readOnlyInputClass} type="text" readOnly value="2.450,00 €" />
                        Verfügbarer Betrag
                    </label>
                </fieldset>

                <fieldset className={fieldsetClass}>
                    <legend className={legendClass}>Empfänger</legend>
                    <label className={labelClass}>
                        Name des Empfängers
                        <input className={`${inputClass} ${error.receiver ? inputErrorClass : ""}`} name="receiver" value={receiver} onChange={handleOnChange} type="text" required />
                        {error.receiver && <span className={errorTextClass}>{error.receiver}</span>}
                    </label>
                    <label className={labelClass}>
                        IBAN
                        <input className={`${inputClass} ${error.iban ? inputErrorClass : ""}`} type="text" name="iban"  value={iban}  onChange={handleOnChange} required />
                        {error.iban && <span className={errorTextClass}>{error.iban}</span>}
                    </label>
                </fieldset>
        
                <fieldset className={fieldsetClass}>
                    <legend className={legendClass}>Überweisungsdetails</legend>
                    <label className={labelClass}>
                        Betrag in Euro
                        <input className={`${inputClass} ${error.amount ? inputErrorClass : ""}`} type="number" name="amount"  value={amount}  onChange={handleOnChange}  />
                        {error.amount && <span className={errorTextClass}>{error.amount}</span>}
                    </label>
                    <label className={labelClass}>
                        Verwendungszweck
                        <input className={`${inputClass} ${error.description ? inputErrorClass : ""}`} type="numer" name="description" onChange={handleOnChange} />
                        {error.description && <span className={errorTextClass}>{error.description}</span>}
                    </label>
                    <label className={labelClass}>
                        Ausführungsdetails
                        <select className={`${inputClass} ${error.operation ? inputErrorClass : ""}`} name="operation" value={operation}  onChange={handleOnChange} >
                            <option value={'Sofort'}>Sofortüberweisung</option>
                            <option value="Termin">Terminüberweisung</option>
                        </select>
                        {error.operation && <span className={errorTextClass}>{error.operation}</span>}
                    </label>
                </fieldset>
                <fieldset className={fieldsetClass}>
                    <legend className={legendClass}>Zusammenfassung</legend>
                    <label className={labelClass}>
                        Überweisungsbetrag
                        <input className={readOnlyInputClass} type="numer" readOnly />
                    </label>
                    <label className={labelClass}>
                        Gebühren
                        <input className={readOnlyInputClass} type="numer" readOnly />
                    </label>
                </fieldset>
                <button className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700" onClick={transferMoney}>Überweisung überprüfen</button>
            </form>
        </div>)

};
