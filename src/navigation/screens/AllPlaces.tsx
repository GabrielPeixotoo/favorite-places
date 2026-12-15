import { StaticScreenProps } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import PlacesList from "../../components/PlacesList";
import { Place } from "../../types/Place";
import { PlaceService } from "../../utils/PlaceService";

type AllPlacesProps = StaticScreenProps<{ place: Place } | undefined>;
export function AllPlaces({ route }: AllPlacesProps) {
  const [places, setPlaces] = useState<Place[]>([]);
  const db = useSQLiteContext();

  useEffect(() => {
    async function fetchPlaces() {
      const places = await PlaceService.fetchPlaces(db);
      setPlaces(places);
    }
    fetchPlaces();
  }, [db]);

  return <PlacesList places={places} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
