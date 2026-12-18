import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import PlacesList from "../../components/PlacesList";
import { Place } from "../../types/Place";
import { PlaceService } from "../../utils/PlaceService";

export function AllPlaces() {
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
