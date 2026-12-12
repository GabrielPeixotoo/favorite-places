const GEOAPIFY_KEY = process.env.EXPO_PUBLIC_GEOAPIFY_KEY;

export default function getMapPreview(lat: number, lng: number) {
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
}