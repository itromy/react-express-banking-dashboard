import { useNotifications } from "../../hooks/useNotifications";

export const NotificationBell = () => {
    const {unreadCount} = useNotifications();

    return (
        <div className="relative inline-flex size-10 items-center justify-center text-slate-200">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-6"
            >
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            <span className="absolute top-0 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold tabular-nums text-white">
                {unreadCount}
            </span>
        </div>
    )

};
