export type Location = {
    lat: number;
    long: number;
}


export type Place = {
    id: string;
    title: string;
    imageUri: string;
    address: string;
    location: Location;
}

export type CreatePlaceDTO = Omit<Place, "id">;
export type UpdatePlaceDTO = Partial<CreatePlaceDTO>;