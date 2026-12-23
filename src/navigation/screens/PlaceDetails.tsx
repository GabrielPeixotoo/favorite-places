import { StaticScreenProps, useNavigation } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import IconButton from "../../components/ui/IconButton";
import OutlinedButton from "../../components/ui/OutlinedButton";
import { Colors } from "../../constants/colors";
import { PlaceService } from "../../services/PlaceService";
import { Place } from "../../types/Place";

type PlaceDetailsProps = StaticScreenProps<{ placeId: string }>;

export function PlaceDetails({ route }: PlaceDetailsProps) {
  const selectedPlaceId = route.params.placeId;
  const db = useSQLiteContext();
  const navigation = useNavigation();
  const [fetchedPlace, setFetchedPlace] = useState<Place>();

  const deletePlace = useCallback(async () => {
    await PlaceService.deletePlace(db, selectedPlaceId);
    navigation.goBack();
  }, [db, navigation, selectedPlaceId]);

  useEffect(() => {
    async function load() {
      const place = await PlaceService.fetchPlaceDetails(db, selectedPlaceId);
      setFetchedPlace(place);
    }
    load();
  }, [db, selectedPlaceId]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: fetchedPlace?.title ?? "",
      headerRight: () => (
        <IconButton iconName="trash" color="red" onPress={deletePlace} />
      ),
    });
  }, [navigation, fetchedPlace, deletePlace]);
  if (!fetchedPlace) {
    return (
      <View style={styles.fallback}>
        <Text>Loading place data...</Text>
      </View>
    );
  }

  function showOnMapHandler() {
    if (!fetchedPlace) {
      return;
    }
    navigation.navigate("Map", {
      locationData: fetchedPlace?.location,
    });
  }
  return (
    <ScrollView>
      <Image style={styles.image} source={{ uri: fetchedPlace.imageUri }} />
      <View style={styles.locationContainer}>
        <View style={styles.addressContainer}>
          <Text style={styles.address}>{fetchedPlace?.location.address}</Text>
        </View>
        <OutlinedButton icon="map" onPress={showOnMapHandler}>
          View on map
        </OutlinedButton>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fallback: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    height: "35%",
    minHeight: 300,
    width: "100%",
  },
  locationContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  addressContainer: {
    padding: 20,
  },
  address: {
    color: Colors.primary500,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
