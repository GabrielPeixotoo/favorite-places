import { useFocusEffect } from "@react-navigation/native";
import * as Notifications from "expo-notifications";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";
import PlacesList from "../../components/PlacesList";
import { Place } from "../../types/Place";
import { PlaceService } from "../../utils/PlaceService";

export function AllPlaces() {
  const [places, setPlaces] = useState<Place[]>([]);
  const db = useSQLiteContext();

  async function scheduleNotificationsHandler() {
    const { granted } = await Notifications.requestPermissionsAsync();
    if (!granted) return;
    Notifications.scheduleNotificationAsync({
      content: {
        title: "My first local notification",
        body: "This is the body of the notification",
        data: {
          userName: "Gabriel",
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 5,
      },
    });
  }

  useFocusEffect(
    useCallback(() => {
      let ignore = false;

      async function load() {
        scheduleNotificationsHandler();
        const places = await PlaceService.fetchPlaces(db);
        if (!ignore) setPlaces(places);
      }
      load();

      return () => {
        ignore = true;
      };
    }, [db]),
  );

  return <PlacesList places={places} />;
}
