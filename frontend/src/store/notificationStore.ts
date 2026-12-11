import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface NotificationState {
  notifications: AppNotification[];
  addNotification: (title: string, message: string) => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
  markAllAsRead: () => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set) => ({
      notifications: [],
      addNotification: (title, message) => set((state) => {
        const newNotif: AppNotification = {
          id: Date.now().toString(),
          title,
          message,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          read: false,
        };
        // En son eklenen en üstte olacak şekilde ve son 15 bildirimi tutacak şekilde ayarla
        const updated = [newNotif, ...state.notifications].slice(0, 15);
        return { notifications: updated };
      }),
      removeNotification: (id) => set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== id)
      })),
      clearAll: () => set({ notifications: [] }),
      markAllAsRead: () => set((state) => ({
        notifications: state.notifications.map((n) => ({ ...n, read: true }))
      }))
    }),
    { name: 'kobio-notifications' } // Bildirimler tarayıcıda saklanır
  )
);