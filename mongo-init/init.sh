#!/bin/bash
echo "Importing data..."

mongoimport --db GalleryDB --collection comments --file /docker-entrypoint-initdb.d/GalleryDB.comments.json --jsonArray
mongoimport --db GalleryDB --collection users --file /docker-entrypoint-initdb.d/GalleryDB.users.json --jsonArray
mongoimport --db GalleryDB --collection images --file /docker-entrypoint-initdb.d/GalleryDB.images.json --jsonArray
mongoimport --db GalleryDB --collection galleries --file /docker-entrypoint-initdb.d/GalleryDB.galleries.json --jsonArray

echo "Done."