import { useFocusEffect } from "@react-navigation/native";

import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useState } from "react";
import PlacesList from "../../components/PlacesList";
import { PlaceService } from "../../services/PlaceService";
import { Place } from "../../types/Place";

export function AllPlaces() {
  const [places, setPlaces] = useState<Place[]>([]);
  const db = useSQLiteContext();

  useFocusEffect(
    useCallback(() => {
      let ignore = false;

      async function load() {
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
