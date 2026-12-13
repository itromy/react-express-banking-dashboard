
import { useNotifications } from '../../hooks/useNotifications'
import NotificationListItem from './NotificationListItem';

const NotificationList = () => {

 const {notifications} = useNotifications();

  return (
    <ul className="absolute top-full right-4 z-20 mt-2 w-80 space-y-2">
        {notifications.map(n => <NotificationListItem key={n.id} notification={n}/>)}
    </ul>
  )
}

export default NotificationList