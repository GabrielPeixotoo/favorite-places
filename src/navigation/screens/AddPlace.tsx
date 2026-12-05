import { StyleSheet } from "react-native";
import PlaceForm from "../../components/PlaceForm";

export function AddPlace() {
  return <PlaceForm />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
});
