import * as Notifications from "expo-notifications";
import { AndroidImportance } from "expo-notifications";
import { useEffect } from "react";
import { Platform } from "react-native";

export function useConfigurePushNotifications() {

    useEffect(() => {

        async function configure() {
            try {
                if (Platform.OS === "android") {
                    await Notifications.setNotificationChannelAsync("default", {
                        name: "Default",
                        importance: AndroidImportance.DEFAULT,
                    });
                }

                const { granted } = await Notifications.requestPermissionsAsync();
                if (!granted) return;

                const { data: token } = await Notifications.getExpoPushTokenAsync();
                console.log(token); // depois: enviar para o backend
            } catch (error) {
                console.warn("Falha ao configurar push:", error);
            }
        }
        configure();

    }, []);
}