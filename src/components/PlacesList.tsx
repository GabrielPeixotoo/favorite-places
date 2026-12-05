import { FlatList, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";
import { Place } from "../types/Place";
import PlaceItem from "./PlaceItem";

type PlacesListProps = {
  places: Place[];
};

export default function PlacesList({ places }: PlacesListProps) {
  if (places.length === 0) {
    return (
      <View style={styles.fallbackContainer}>
        <Text style={styles.fallbackText}>
          No places added yet - start adding some!
        </Text>
      </View>
    );
  }

  function OnPlacePress(place: Place) {}

  return (
    <FlatList
      data={places}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <PlaceItem place={item} onPress={OnPlacePress} />
      )}
    />
  );
}
const styles = StyleSheet.create({
  fallbackContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  fallbackText: {
    fontSize: 16,
    color: Colors.primary200,
  },
});
