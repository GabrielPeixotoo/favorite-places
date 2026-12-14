export type LocationData = {
    lat: number;
    lng: number;
    address?: string;
}


export type Place = {
    id: string;
    title: string;
    imageUri: string;
    location: LocationData;
}

export type CreatePlaceDTO = Omit<Place, "id">;
export type UpdatePlaceDTO = Partial<CreatePlaceDTO>;