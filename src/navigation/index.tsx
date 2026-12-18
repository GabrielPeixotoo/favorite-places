import {
  createStaticNavigation,
  StaticParamList,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import IconButton from "../components/ui/IconButton";
import { Colors } from "../constants/colors";
import { AddPlace } from "./screens/AddPlace";
import { AllPlaces } from "./screens/AllPlaces";
import { Map } from "./screens/Map";
import { PlaceDetails } from "./screens/PlaceDetails";

const RootStack = createNativeStackNavigator({
  screenOptions: {
    animation: "slide_from_right",
    headerStyle: {
      backgroundColor: Colors.primary500,
    },
    headerTintColor: Colors.gray700,
    contentStyle: {
      backgroundColor: Colors.gray700,
    },
  },
  screens: {
    AllPlaces: {
      screen: AllPlaces,
      options: ({ navigation }) => ({
        title: "Your Favorite Places",
        headerRight: ({ tintColor }) => (
          <IconButton
            onPress={() => navigation.navigate("AddPlace")}
            iconName="add"
            color={tintColor}
          />
        ),
      }),
    },
    AddPlace: {
      screen: AddPlace,
      options: { title: "Add Place" },
    },
    PlaceDetails: {
      screen: PlaceDetails,
      options: {
        title: "Place Details",
        headerBackButtonDisplayMode: "minimal",
      },
    },
    Map: {
      screen: Map,
    },
  },
});
export const Navigation = createStaticNavigation(RootStack);

type RootStackType = typeof RootStack;

export type RootStackParamList = StaticParamList<typeof RootStack>;

declare module "@react-navigation/native" {
  interface RootNavigator extends RootStackType {}
}
