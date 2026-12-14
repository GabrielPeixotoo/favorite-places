import { StaticScreenProps } from "@react-navigation/native";
import { useState } from "react";
import { StyleSheet } from "react-native";
import PlacesList from "../../components/PlacesList";
import { Place } from "../../types/Place";

type AllPlacesProps = StaticScreenProps<{ place: Place } | undefined>;
export function AllPlaces({ route }: AllPlacesProps) {
  const [loadedPlaces, setLoadedPlaces] = useState<Place[]>([]);
  const [lastParams, setLastParams] = useState<typeof route.params>();

  if (route.params !== lastParams) {
    setLastParams(route.params);
    if (route.params) {
      const newPlace = route.params.place;
      setLoadedPlaces((current) => [...current, newPlace]);
    }
  }

  return <PlacesList places={loadedPlaces} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
