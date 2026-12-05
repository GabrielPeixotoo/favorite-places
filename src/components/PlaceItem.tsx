import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Place } from "../types/Place";

type PlaceItemProps = {
  place: Place;
  onPress: (place: Place) => void;
};

export default function PlaceItem({ place, onPress }: PlaceItemProps) {
  return (
    <Pressable onPress={() => onPress(place)}>
      <Image source={{ uri: place.imageUri }} />
      <View>
        <Text>{place.title}</Text>
        <Text>{place.address}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({});
