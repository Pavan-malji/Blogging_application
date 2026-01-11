# Blogging Application

A full-stack blogging platform built with Node.js, Express, MongoDB, and EJS. Users can create accounts, write blog posts, upload images, and interact with content through comments.

## Features

- **User Authentication**: Sign up and sign in with JWT-based authentication
- **Blog Management**: Create, view, and manage blog posts
- **Image Upload**: Upload cover images for blog posts
- **Comments**: Add comments to blog posts
- **Responsive UI**: Clean interface with EJS templating

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Template Engine**: EJS
- **File Upload**: Multer
- **Environment Variables**: dotenv

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Blogging_application
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory (use `.env.example` as reference):
```env
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=8000
```

4. Start the application:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

5. Open your browser and navigate to:
```
http://localhost:8000
```
(Or the port specified in your `.env` file)

## Project Structure

```
├── index.js              # Application entry point
├── models/               # Database models
│   ├── user.js
│   ├── blog.js
│   └── comment.js
├── routes/               # Route handlers
│   ├── user.js
│   └── blog.js
├── middlewares/          # Custom middleware
│   └── authentication.js
├── services/             # Business logic
│   └── authentication.js
├── views/                # EJS templates
│   ├── Home.ejs
│   ├── addBlog.ejs
│   ├── blog.ejs
│   ├── signin.ejs
│   ├── signup.ejs
│   └── partials/
└── public/               # Static assets
    ├── images/
    └── uploads/          # User uploaded files
```

## Usage

1. **Sign Up**: Create a new account
2. **Sign In**: Log in with your credentials
3. **Create Blog**: Write and publish blog posts with images
4. **View Blogs**: Browse all published blogs on the home page
5. **Add Comments**: Engage with blog posts through comments

## License

ISC
