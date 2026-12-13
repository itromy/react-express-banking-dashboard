import type { Notification } from '../../models/notification'
import { useNotifications } from '../../hooks/useNotifications';

const typeStyles: Record<Notification['type'], { border: string; badge: string }> = {
    info: { border: 'border-l-blue-500', badge: 'bg-blue-50 text-blue-700' },
    success: { border: 'border-l-emerald-500', badge: 'bg-emerald-50 text-emerald-700' },
    warning: { border: 'border-l-amber-500', badge: 'bg-amber-50 text-amber-700' },
}

const NotificationListItem = ({notification}: {notification: Notification}) => {
  const styles = typeStyles[notification.type]
  const {removeNotification} = useNotifications();

  return (
    <li key={notification.id} className="relative">
        <button
            className="absolute top-2 right-2 z-10 flex size-6 items-center justify-center rounded-md text-xs text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700"
            onClick={() => removeNotification(notification.id)}>X</button>
        <article
            className={`rounded-lg border-l-4 px-4 py-3 ring-1 ring-slate-200 ${
                notification.read
                    ? 'border-l-slate-300 bg-slate-50 opacity-70'
                    : `${styles.border} bg-white shadow-sm`
            }`}
        >
            <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${styles.badge}`}>{notification.type}</span>
            <span className="ml-2 text-xs tabular-nums text-slate-400">{notification.createdAt}</span>
            <h3 className={`mt-1 text-sm ${notification.read ? 'font-medium text-slate-600' : 'font-semibold text-slate-900'}`}>{notification.title}</h3>
            <p className="mt-0.5 text-sm text-slate-500">{notification.message}</p>
        </article>
    </li>
  )
}

export default NotificationListItem
