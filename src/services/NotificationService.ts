import * as Notifications from "expo-notifications";

export const NotificationService = {
    async scheduleNotificationsHandler(content: Notifications.NotificationContentInput) {
        const { granted } = await Notifications.requestPermissionsAsync();
        if (!granted) return;
        Notifications.scheduleNotificationAsync({
            content,
            trigger: null,
        });
    }
}