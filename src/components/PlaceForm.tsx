import { useCallback, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Colors } from "../constants/colors";
import { CreatePlaceDTO, LocationData } from "../types/Place";
import ImagePicker from "./ImagePicker";
import LocationPicker from "./LocationPicker";
import Button from "./ui/Button";

type PlaceFormProps = {
  onCreatePlace: (data: CreatePlaceDTO) => void;
};

export default function PlaceForm({ onCreatePlace }: PlaceFormProps) {
  const [enteredTitle, setEnteredTitle] = useState("");
  const [imageUri, setImageUrl] = useState("");
  const [locationData, setLocationData] = useState<LocationData>();

  function changeTitleHandler(enteredText: string) {
    setEnteredTitle(enteredText);
  }

  function savePlaceHandler() {
    if (!enteredTitle || !imageUri || !locationData) {
      Alert.alert(
        "Dados incompletos",
        "Preencha título, imagem e localização.",
      );
      return;
    }

    const place: CreatePlaceDTO = {
      title: enteredTitle,
      imageUri: imageUri,
      location: {
        lat: locationData?.lat ?? 0,
        lng: locationData?.lng ?? 0,
        address: locationData?.address ?? "",
      },
    };

    onCreatePlace(place);
  }
  function pickImageHandler(imageUri: string) {
    setImageUrl(imageUri);
  }
  const pickLocationHandler = useCallback((data: LocationData) => {
    setLocationData(data);
    console.log(data);
  }, []);

  return (
    <ScrollView style={style.form}>
      <View>
        <Text style={style.label}>Title</Text>
        <TextInput style={style.input} onChangeText={changeTitleHandler} />
      </View>
      <ImagePicker onPickImage={pickImageHandler} />
      <LocationPicker onPickLocation={pickLocationHandler} />
      <Button onPress={savePlaceHandler}> Add Place</Button>
    </ScrollView>
  );
}

const style = StyleSheet.create({
  form: {
    flex: 1,
    padding: 24,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 4,
    color: Colors.primary500,
  },
  input: {
    marginVertical: 8,
    paddingHorizontal: 4,
    paddingVertical: 8,
    fontSize: 16,
    borderBottomColor: Colors.primary700,
    borderBottomWidth: 2,
    backgroundColor: Colors.primary100,
  },
});
