# Mosaic | Image and Gallery Management

<p align="center">
  <img src="https://img.shields.io/badge/backend-Node.js%20%2B%20Express-339933" alt="Node.js and Express">
  <img src="https://img.shields.io/badge/database-MongoDB-47A248" alt="MongoDB">
  <img src="https://img.shields.io/badge/templates-Pug-A86454" alt="Pug">
</p>

Mosaic is a pinterest-like web application for browsing images and managing galleries. Users can create galleries, upload images, and comment on images. The application includes user authentication, administrator views, gallery statistics, and Swagger API documentation.

## What It Does

- **Image Discovery** with a public feed and individual image pages
- **Gallery Management** for creating, browsing, and managing image galleries
- **Image Uploads** with image names, descriptions, and gallery assignment
- **Comments** on images for authenticated users
- **User Authentication** with JWT tokens stored in cookies
- **Administration** with user management and gallery statistics
- **API Documentation** generated with Swagger UI

## Architecture

```mermaid
flowchart TD
    Browser --> App["Express application<br/>(Pug views)"]

    subgraph AppComponents["Application components"]
        Routes["Routes<br/>users, images, galleries,<br/>comments, statistics"]
        Middleware["Middleware<br/>JWT authentication<br/>and user context"]
        Controllers["Controllers<br/>request handling<br/>and application logic"]
        Models["Mongoose models"]

        Middleware --> Routes
        Routes --> Controllers
        Controllers --> Models
    end

    App --> Routes
    Models --> MongoDB[(MongoDB)]
```

- **Backend:** Node.js, Express
- **Views:** Pug
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens, cookie-parser, bcrypt
- **Validation:** express-validator
- **API docs:** swagger-jsdoc and swagger-ui-express
- **Uploads:** Multer, stored under `public/images`

## Main Pages and Routes

| Route | Description | Authentication |
|---|---|---|
| `/` | Welcome page | No |
| `/images/all` | Browse all images | No |
| `/images/image/:id` | View an image and its comments | No |
| `/images` | Image list | No |
| `/galleries` | Gallery list | No |
| `/galleries/gallery_browse` | Browse galleries | Yes |
| `/galleries/your_galleries` | Manage your galleries | Yes |
| `/images/image_add` | Add an image | Yes |
| `/galleries/gallery_add` | Create a gallery | Yes |
| `/images/:imageId/comments` | Add a comment | Yes |
| `/users/user_add` | Create an account | No |
| `/users/user_login` | Sign in | No |
| `/users/user_logout` | Sign out | No |
| `/stats` | Gallery and image statistics | No |
| `/api-docs` | Swagger UI | No |

## API Documentation

Swagger UI is available at:

```text
http://localhost:3000/api-docs
```


## Repository Layout

```text
.
├── app.js                  # Express configuration and middleware
├── bin/www                 # HTTP server entry point
├── controllers/            # Route handlers and application logic
├── middleware/             # Authentication and user context
├── models/                 # Mongoose models
├── mongo-init/             # MongoDB initialization and sample data
├── public/
│   ├── images/             # Static and uploaded images
│   └── stylesheets/        # Application styles
├── routes/                 # Express routes and Swagger annotations
└── views/                  # Pug templates
```

## Data Models

- **User:** first name, last name, username, password, timestamps
- **Gallery:** name, description, owner, timestamps
- **Image:** name, description, file path, gallery, timestamps
- **Comment:** content, author, image, creation date
