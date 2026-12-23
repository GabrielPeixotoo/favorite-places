import * as Notifications from "expo-notifications";
import { useEffect } from "react";

export function useNotificationResponse() {
    useEffect(() => {
        const subscription = Notifications.addNotificationResponseReceivedListener((notification) => {
            console.log(notification);
        });

        return () => subscription.remove();
    }, []);
}