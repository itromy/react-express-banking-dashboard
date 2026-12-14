import { AccountBalance } from "../components/AccountBalance";
import { useTransactions } from "../hooks/useTransactions";
import { NotificationBarView } from "./NotificationBarView";
import { TransActionListView } from "./TransactionListView";
import { TransferView } from "./TransferView";

export const DashboardView = () => {
    const { accountBalance, transactions, isFetching, error, reloadTransactions } = useTransactions();

    return (
        <div className="grid w-full grid-cols-2 gap-6">
            <div className="col-span-2">
                <NotificationBarView/>
            </div>
            <div className="col-span-2">
                <AccountBalance balance={accountBalance} isFetching={isFetching}/>
            </div>
            <TransActionListView
                transactions={transactions}
                isFetching={isFetching}
                error={error}
                reloadTransactions={reloadTransactions}
            />
            <TransferView/>
        </div>
    )
};
