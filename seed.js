const MongoClient = require('mongodb').MongoClient;
const uri = process.env.MONGO_URI || "mongodb://localhost:27017";

async function run() {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const database = client.db("GalleryDB");
        const users = database.collection("users");
        const galleries = database.collection("galleries");
        const images = database.collection("images");

        const userList = [
            { first_name: "Piotr", last_name: "Janowski", username: "pjanowski" },
            { first_name: "Jan", last_name: "Nowakowski", username: "jnowakowski" },
            { first_name: "Andrzej", last_name: "Piotrowski", username: "apiotrowski" }
        ];

        const userResult = await users.insertMany(userList);
        console.log(`Dodano ${userResult.insertedCount} użytkowników do bazy.`);
        const userIds = Object.values(userResult.insertedIds);

        const galleryList = [
            {
                name: "GaleriaJK 1",
                description: "Opis Galeria1",
                owner: userIds[0],
                date: "Sat May 02 2026 11:12:07 GMT+0200 (czas środkowoeuropejski letni)",

            },
            {
                name: "GaleriaJK 2",
                description: "Opis Galeria2",
                owner: userIds[0],
                date: "Sat May 02 2026 11:12:07 GMT+0200 (czas środkowoeuropejski letni)",

            },
            {
                name: "Galeria PJ1",
                description: "Opis GaleriaPJ1",
                owner: userIds[0],
                date: "Sat May 02 2026 11:12:07 GMT+0200 (czas środkowoeuropejski letni)",
            },
            {
                name: "Galeria PJ 2",
                description: "Galeria PJ2",
                owner: userIds[0],
                date: "Sat May 02 2026 11:12:07 GMT+0200 (czas środkowoeuropejski letni)",
            }
        ];

        const galleryResult = await galleries.insertMany(galleryList);
        console.log(`Dodano ${galleryResult.insertedCount} galerie do bazy.`);
        const galleryIds = Object.values(galleryResult.insertedIds);


        const imageList = [
            { name: "obrazek1", path: "./images/obrazek1", description: "obrazek1 z galerii JK 1", gallery: galleryIds[0] },
            { name: "obrazek2", path: "./images/obrazek2", description: "obrazek2 z galerii JK 1", gallery: galleryIds[0] },
            { name: "obrazek1", path: "./images/obrazek1", description: "obrazek1 z galerii PJ 2", gallery: galleryIds[0] },
            { name: "obrazek2", path: "./images/obrazek2", description: "obrazek2 z galerii PJ 2", gallery: galleryIds[0] }
        ];

        const imageResult = await images.insertMany(imageList);

        console.log(`Dodano ${imageResult.insertedCount} obrazów do bazy.`);
    } finally {
        await client.close();
    }
}

run().catch(console.dir);