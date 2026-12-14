import { StaticScreenProps, useNavigation } from "@react-navigation/native";
import { StyleSheet } from "react-native";
import PlaceForm from "../../components/PlaceForm";
import { LocationData, Place } from "../../types/Place";

type AddPlaceProps = {
  locationData: LocationData;
};

type Props = StaticScreenProps<AddPlaceProps | undefined>;

export function AddPlace(props: Props) {
  const navigation = useNavigation();

  function createPlaceHandler(place: Place) {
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
