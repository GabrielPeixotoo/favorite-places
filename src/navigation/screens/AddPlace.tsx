import { StaticScreenProps, useNavigation } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import PlaceForm from "../../components/PlaceForm";
import { CreatePlaceDTO, LocationData } from "../../types/Place";
import { PlaceService } from "../../utils/PlaceService";

type AddPlaceProps = {
  locationData: LocationData;
};

type Props = StaticScreenProps<AddPlaceProps | undefined>;

export function AddPlace(props: Props) {
  const navigation = useNavigation();
  const db = useSQLiteContext();

  async function createPlaceHandler(place: CreatePlaceDTO) {
    console.log(place);
    await PlaceService.insertPlace(db, place);
    navigation.navigate("AllPlaces");
  }

  return <PlaceForm onCreatePlace={createPlaceHandler} />;
}
