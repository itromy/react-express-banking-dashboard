import { createContext } from "react";
import { type Notification } from "../models/notification";

type NotificationContextType = {
  notifications: Notification[];
  addNotification: (title: string, message: string, type: Notification["type"]) => void;
  removeNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  unreadCount: number;
};

export const NotificationContext = createContext<NotificationContextType | null>(null);