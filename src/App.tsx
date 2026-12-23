import { Assets as NavigationAssets } from "@react-navigation/elements";
import { DarkTheme, DefaultTheme } from "@react-navigation/native";
import { Asset } from "expo-asset";
import { createURL } from "expo-linking";
import * as Notifications from "expo-notifications";
import * as SplashScreen from "expo-splash-screen";
import { SQLiteProvider } from "expo-sqlite";
import { useColorScheme } from "react-native";
import { useConfigurePushNotifications } from "./hooks/useConfigurePushNotifications";
import { useNotificationResponse } from "./hooks/useNotificationResponse";
import { Navigation } from "./navigation";
import { init } from "./utils/database";

Notifications.setNotificationHandler({
  handleNotification: async () => {
    return {
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    };
  },
});

Asset.loadAsync([
  ...NavigationAssets,
  require("./assets/newspaper.png"),
  require("./assets/bell.png"),
]);

SplashScreen.preventAutoHideAsync();

const linking = {
  enabled: "auto" as const,
  prefixes: [createURL("/")],
};

export function App() {
  const colorScheme = useColorScheme();

  const theme = colorScheme === "dark" ? DarkTheme : DefaultTheme;
  useConfigurePushNotifications();
  useNotificationResponse();

  return (
    <SQLiteProvider databaseName="places.db" onInit={init}>
      <Navigation
        theme={theme}
        linking={linking}
        onReady={() => {
          SplashScreen.hideAsync();
        }}
      />
    </SQLiteProvider>
  );
}
