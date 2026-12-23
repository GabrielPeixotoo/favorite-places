import { StaticScreenProps, useNavigation } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { Alert } from "react-native";
import PlaceForm from "../../components/PlaceForm";
import { NotificationService } from "../../services/NotificationService";
import { PlaceService } from "../../services/PlaceService";
import { CreatePlaceDTO, LocationData } from "../../types/Place";

type AddPlaceProps = {
  locationData: LocationData;
};

type Props = StaticScreenProps<AddPlaceProps | undefined>;

export function AddPlace(props: Props) {
  const navigation = useNavigation();
  const db = useSQLiteContext();

  async function createPlaceHandler(place: CreatePlaceDTO) {
    try {
      await PlaceService.insertPlace(db, place);
      await NotificationService.scheduleNotificationsHandler({
        title: "My first local notification",
        body: "This is the body of the notification",
        data: {
          userName: "Gabriel",
        },
      });
      navigation.navigate("AllPlaces");
    } catch {
      Alert.alert("Error", "Something wrong occurred while saving the place.");
    }
  }

  return <PlaceForm onCreatePlace={createPlaceHandler} />;
}
