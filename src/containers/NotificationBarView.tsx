import { NotificationBell } from "../components/notifications/NotificationBell";
import NotificationList from "../components/notifications/NotificationList";

export const NotificationBarView = () => {
    return (
    <div className="fixed top-0 left-0 z-30 flex w-full items-center justify-end bg-slate-900 px-4 py-2">
        <NotificationBell/>
        <NotificationList/>
    </div>
    )
};