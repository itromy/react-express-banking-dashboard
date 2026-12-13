import { type ReactNode, useEffect, useState } from "react";
import { NotificationContext } from "../context/NotificationContext";
import { type Notification } from "../models/notification";

const API_URL = "http://localhost:3000/api/notifications";

const formatDate = (date: Date): string => {
    const pad = (value: number) => String(value).padStart(2, "0");

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}-${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const generateId = (): string => `${Math.floor(Math.random() * 10001)}`;

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        fetch(API_URL)
            .then(res => {
                if (!res.ok) throw new Error("Notifications konnten nicht geladen werden.");

                return res.json();
            })
            .then(body => setNotifications(body.data))
            .catch(e => console.error(e));
    }, []);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const addNotification = (title: string, message: string, type: Notification["type"]) => {
        setNotifications(prev => [...prev, {
            id: generateId(),
            title,
            message,
            type,
            read: false,
            createdAt: formatDate(new Date()),
        }]);
    };

    const removeNotification = (id: string) => {
        fetch(`${API_URL}/${id}`, { method: "DELETE" })
            .then(res => {
                if (!res.ok) throw new Error("Notification konnte nicht gelöscht werden.");

                setNotifications(prev => prev.filter(n => n.id !== id));
            })
            .catch(e => console.error(e));
    };

    return (
        <NotificationContext.Provider value={{ notifications, addNotification, removeNotification, unreadCount, markAsRead }}>
            {children}
        </NotificationContext.Provider>
    );
};
