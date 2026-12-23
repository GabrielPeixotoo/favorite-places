import { File, Paths } from "expo-file-system";
import { SQLiteDatabase } from "expo-sqlite";
import { CreatePlaceDTO, Place } from "../types/Place";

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
        imageUri: new File(Paths.document, row.imageUri).uri,
        location: {
            lat: row.lat,
            lng: row.lng,
            address: row.address,
        },
    };
}

async function saveImage(tempUri: string): Promise<string> {
    const source = new File(tempUri);
    const fileName = `${Date.now()}-${source.name}`;
    const dest = new File(Paths.document, fileName);
    await source.copy(dest);
    return fileName;
}

function deleteImageSafe(fileName: string) {
    try {
        const file = new File(Paths.document, fileName);
        if (file.exists) file.delete();
    } catch (e) {
        console.warn("Falha ao apagar imagem:", e);
    }
}

export const PlaceService = {
    async insertPlace(db: SQLiteDatabase, place: CreatePlaceDTO) {
        const fileName = await saveImage(place.imageUri);
        try {
            const result = await db.runAsync(
                `INSERT INTO places (title, imageUri, address, lat, lng)
     VALUES ($title, $imageUri, $address, $lat, $lng)`,
                {
                    $title: place.title,
                    $imageUri: fileName,
                    $address: place.location.address ?? '',
                    $lat: place.location.lat,
                    $lng: place.location.lng,
                }
            );

            return result.lastInsertRowId;
        } catch (error) {
            deleteImageSafe(fileName);
            throw error;
        }
    },

    async fetchPlaces(db: SQLiteDatabase) {
        const rows = await db.getAllAsync<PlaceRow>("SELECT * FROM places");
        return rows.map(toPlace);
    },

    async fetchPlaceDetails(db: SQLiteDatabase, placeId: string): Promise<Place | undefined> {
        const row = await db.getFirstAsync<PlaceRow>("SELECT * FROM places WHERE id=($id)", {
            $id: placeId
        });
        if (!row) {
            return;
        }
        return toPlace(row);
    },

    async deletePlace(db: SQLiteDatabase, placeId: string) {

        const row = await db.getFirstAsync<{ imageUri: string }>(
            "SELECT imageUri from places where id = ?",
            Number(placeId)
        );

        if (!row) return;


        const result = await db.runAsync("DELETE FROM places where id=?", Number(placeId));


        if (result.changes > 0) {
            deleteImageSafe(row.imageUri);
        }
    }
}