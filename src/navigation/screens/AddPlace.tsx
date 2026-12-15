import { StaticScreenProps, useNavigation } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { StyleSheet } from "react-native";
import PlaceForm from "../../components/PlaceForm";
import { LocationData, Place } from "../../types/Place";
import { PlaceService } from "../../utils/PlaceService";

type AddPlaceProps = {
  locationData: LocationData;
};

type Props = StaticScreenProps<AddPlaceProps | undefined>;

export function AddPlace(props: Props) {
  const navigation = useNavigation();
  const db = useSQLiteContext();

  async function createPlaceHandler(place: Place) {
    console.log(place);
    await PlaceService.insertPlace(db, place);
    navigation.navigate("AllPlaces", {
      place: place,
    });
  }

  return <PlaceForm onCreatePlace={createPlaceHandler} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
