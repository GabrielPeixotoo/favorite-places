import { SQLiteDatabase } from "expo-sqlite";
import { Place } from "../types/Place";


type PlaceRow = {
    id: number;
    title: string;
    imageUri: string;
    address: string;
    lat: number;
    lng: number;
};


function toPlace(row: PlaceRow): Place {
    return {
        id: row.id.toString(),
        title: row.title,
        imageUri: row.imageUri,
        location: {
            lat: row.lat,
            lng: row.lng,
            address: row.address,
        },
    };
}

export const PlaceService = {
    async insertPlace(db: SQLiteDatabase, place: Place) {

        const result = await db.runAsync(
            `INSERT INTO places (title, imageUri, address, lat, lng)
     VALUES ($title, $imageUri, $address, $lat, $lng)`,
            {
                $title: place.title,
                $imageUri: place.imageUri,
                $address: place.location.address ?? '',
                $lat: place.location.lat,
                $lng: place.location.lng,
            }
        );

        return result.lastInsertRowId;

    },

    async fetchPlaces(db: SQLiteDatabase) {
        const rows = await db.getAllAsync<PlaceRow>("SELECT * FROM places");
        return rows.map(toPlace);
    }
}