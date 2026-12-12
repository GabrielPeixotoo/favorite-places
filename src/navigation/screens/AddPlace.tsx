import { StaticScreenProps } from "@react-navigation/native";
import { StyleSheet } from "react-native";
import PlaceForm from "../../components/PlaceForm";
import { LocationData } from "../../utils/location";

type Props = StaticScreenProps<LocationData | undefined>;

export function AddPlace({ route }: Props) {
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
