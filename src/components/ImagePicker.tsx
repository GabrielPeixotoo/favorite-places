import {
  ImagePickerAsset,
  launchCameraAsync,
  PermissionStatus,
  useCameraPermissions,
} from "expo-image-picker";
import { useState } from "react";
import { Alert, FlatList, Image, StyleSheet, View } from "react-native";
import { Colors } from "../constants/colors";
import OutlinedButton from "./ui/OutlinedButton";

export default function ImagePicker() {
  const [cameraPermissionInfo, requestPermission] = useCameraPermissions();
  const [pickedImages, setPickedImages] = useState<ImagePickerAsset[]>([]);

  async function verifyPermissions() {
    if (cameraPermissionInfo?.status === PermissionStatus.UNDETERMINED) {
      const permissionResponse = await requestPermission();

      return permissionResponse.granted;
    }

    if (cameraPermissionInfo?.status === PermissionStatus.DENIED) {
      Alert.alert(
        "Insufficient Permissions!",
        "You need to grand camera permissions to use this app",
      );
      return false;
    }

    return true;
  }

  async function takeImageHandler() {
    const hasPermission = await verifyPermissions();

    if (!hasPermission) {
      return;
    }

    const picture = await launchCameraAsync({
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.5,
    });

    if (!picture.assets) {
      return;
    }

    setPickedImages((current) => [...current, ...picture.assets]);
  }

  return (
    <View>
      <View style={styles.imagePreview}>
        <FlatList
          data={pickedImages}
          horizontal
          keyExtractor={(item) => item.uri}
          showsHorizontalScrollIndicator={true}
          renderItem={({ item }) => (
            <Image style={styles.image} source={{ uri: item.uri }} />
          )}
        />
      </View>

      <OutlinedButton icon="camera" onPress={takeImageHandler}>
        Take Image
      </OutlinedButton>
    </View>
  );
}

const styles = StyleSheet.create({
  imagePreview: {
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
});
