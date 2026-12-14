import {
  getCurrentPositionAsync,
  PermissionStatus,
  useForegroundPermissions,
} from "expo-location";

import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { Alert, Image, StyleSheet, View } from "react-native";
import { Colors } from "../constants/colors";
import { RootStackParamList } from "../navigation";
import { LocationData } from "../types/Place";
import { LocationService } from "../utils/location";
import OutlinedButton from "./ui/OutlinedButton";

type LocationPickerProps = {
  onPickLocation: (data: LocationData) => void;
};

export default function LocationPicker({
  onPickLocation,
}: LocationPickerProps) {
  const [locationPermissionInformation, requestPermission] =
    useForegroundPermissions();

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList, "AddPlace">>();
  const route = useRoute<RouteProp<RootStackParamList, "AddPlace">>();

  const pickedLocation = route.params;

  async function verifyPermissions() {
    if (
      locationPermissionInformation?.status === PermissionStatus.UNDETERMINED
    ) {
      const permissionResponse = await requestPermission();

      return permissionResponse.granted;
    }

    if (locationPermissionInformation?.status === PermissionStatus.DENIED) {
      Alert.alert(
        "Insufficient Permissions!",
        "You need to grant location permissions to use this app",
      );
      return false;
    }

    return true;
  }

  useEffect(() => {
    async function fetchAddress() {
      if (pickedLocation) {
        const address = await LocationService.getAddress(
          pickedLocation.locationData,
        );
        onPickLocation({ ...pickedLocation.locationData, address: address });
      }
    }

    fetchAddress();
  }, [pickedLocation, onPickLocation]);

  async function getLocationHandler() {
    const hasPermission = await verifyPermissions();
    console.log(hasPermission);

    if (!hasPermission) {
      return;
    }

    const location = await getCurrentPositionAsync();
    navigation.setParams({
      locationData: {
        lat: location.coords.latitude,
        lng: location.coords.longitude,
      },
    });
  }

  function pickOnMapHandler() {
    navigation.navigate("Map");
  }

  return (
    <View>
      <View style={styles.mapPreview}>
        {pickedLocation && (
          <Image
            style={styles.image}
            source={{
              uri: LocationService.getMapPreview({
                lat: pickedLocation.locationData?.lat,
                lng: pickedLocation.locationData?.lng,
              }),
            }}
          />
        )}
      </View>
      <View style={styles.actions}>
        <OutlinedButton onPress={getLocationHandler} icon="location">
          Locate User
        </OutlinedButton>
        <OutlinedButton onPress={pickOnMapHandler} icon="map">
          Pick on Map
        </OutlinedButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapPreview: {
    width: "100%",
    height: 200,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary100,
    borderRadius: 4,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});
