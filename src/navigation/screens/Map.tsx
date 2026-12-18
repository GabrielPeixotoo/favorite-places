import { StaticScreenProps, useNavigation } from "@react-navigation/native";
import { useCallback, useLayoutEffect, useState } from "react";
import { Alert, StyleSheet } from "react-native";
import MapView, {
  LatLng,
  MapPressEvent,
  Marker,
  Region,
} from "react-native-maps";
import IconButton from "../../components/ui/IconButton";
import { LocationData } from "../../types/Place";

type MapProps = StaticScreenProps<{ locationData: LocationData } | undefined>;

export function Map({ route }: MapProps) {
  const locationData = route.params?.locationData;

  const initialLocation = locationData && {
    latitude: locationData.lat,
    longitude: locationData.lng,
  };

  const isReadOnly = !!locationData;

  const [selectedLocation, setSelectedLocation] = useState<LatLng | undefined>(
    initialLocation,
  );

  const navigation = useNavigation();

  const region: Region = {
    latitude: initialLocation?.latitude ?? 37.78,
    longitude: initialLocation?.longitude ?? -122.43,
    latitudeDelta: 0.922,
    longitudeDelta: 0.0421,
  };

  function selectLocationHandler(event: MapPressEvent) {
    if (isReadOnly) {
      return;
    }

    const latitude = event.nativeEvent.coordinate.latitude;
    const longitude = event.nativeEvent.coordinate.longitude;

    setSelectedLocation({ latitude, longitude });
  }

  const savePickedLocationHandler = useCallback(() => {
    if (!selectedLocation) {
      Alert.alert(
        "No location picked!",
        "You have to pick a location (by tapping on the map) first!",
      );
      return;
    }

    navigation.navigate(
      "AddPlace",
      {
        locationData: {
          lat: selectedLocation?.latitude,
          lng: selectedLocation?.longitude,
        },
      },
      { pop: true },
    );
  }, [navigation, selectedLocation]);

  useLayoutEffect(() => {
    if (isReadOnly) {
      return;
    }

    navigation.setOptions({
      headerRight: () => (
        <IconButton
          iconName="save"
          size={24}
          onPress={savePickedLocationHandler}
        />
      ),
    });
  }, [navigation, savePickedLocationHandler, isReadOnly]);

  return (
    <MapView
      style={styles.map}
      initialRegion={region}
      onPress={selectLocationHandler}
    >
      {selectedLocation && <Marker coordinate={selectedLocation} />}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
