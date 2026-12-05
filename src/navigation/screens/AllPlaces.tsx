import { StyleSheet } from "react-native";
import PlacesList from "../../components/PlacesList";

export function AllPlaces() {
  return <PlacesList places={[]} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
