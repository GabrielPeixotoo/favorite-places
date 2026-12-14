import { LocationData } from "../types/Place";

const GEOAPIFY_KEY = process.env.EXPO_PUBLIC_GEOAPIFY_KEY;




type ReverseGeocodeResponse = {
    features: {
        properties: {
            formatted: string;
        };
    }[];
};


export const LocationService = {
    getMapPreview({ lat, lng }: LocationData) {
        const params = new URLSearchParams({
            style: "osm-bright-smooth",
            width: "600",
            height: "400",
            center: `lonlat:${lng},${lat}`,
            zoom: "15",
            marker: `lonlat:${lng},${lat};color:#bb3f73;size:large`,
            apiKey: GEOAPIFY_KEY ?? "",
        });

        return `https://maps.geoapify.com/v1/staticmap?${params.toString()}`;
    },

    async getAddress({ lat, lng }: LocationData): Promise<string> {

        const params = new URLSearchParams({
            lat: lat.toString(),
            lon: lng.toString(),
            apiKey: GEOAPIFY_KEY ?? "",
        });
        const url = `https://api.geoapify.com/v1/geocode/reverse?${params.toString()}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch address!")
        }

        const data: ReverseGeocodeResponse = await response.json();
        return data.features[0]?.properties.formatted;

    }
}



