import { NotificationBarView } from "./NotificationBarView";
import { TransActionListView } from "./TransactionListView";
import { TransferView } from "./TransferView";

export const DashboardView = () => {
    return (
        <div className="grid w-full grid-cols-2 gap-6">
            <div className="col-span-2">
                <NotificationBarView/>
            </div>
            <TransActionListView/>
            <TransferView/>
        </div>
    )
};
