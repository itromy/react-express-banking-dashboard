import { useContext } from "react"
import { NotificationContext } from "../context/NotificationContext"

export const useNotifications = () => {

    const context = useContext(NotificationContext);

    if(!context) {
        throw Error('Notification context is not provided!');
    }

    return context
}