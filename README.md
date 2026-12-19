
# URL Shortener

A full-stack URL Shortener application that converts long URLs into short, shareable links. Users can generate short URLs and access the original websites through the generated links.

Built using React.js, Node.js, Express.js, and MongoDB.

## Features

- Convert long URLs into short URLs.
- Generate unique short URL codes.
- Redirect users to original URLs.
- Validate URLs before shortening.
- Store URL records in MongoDB.
- Copy and share generated short links.
- Responsive and user-friendly interface.
- REST API integration between frontend and backend.

## Tech Stack

### Frontend
- React.js
- JavaScript (ES6)
- CSS
- Vite
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript

### Tools
- Git & GitHub
- Postman
- Visual Studio Code

## Project Structure

```text
urlshortner/
│
├── Backend/
│   ├── models/
│   │   └── url.js
│   ├── routes/
│   │   └── url.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

## How It Works

1. User enters a long URL in the frontend.
2. Frontend sends the URL to the backend API.
3. Backend validates the submitted URL.
4. A unique short URL code is generated.
5. Original URL and short code are stored in MongoDB.
6. Generated short URL is returned to the frontend.
7. When someone opens the short URL, the backend redirects them to the original website.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to Project Directory

```bash
cd urlshortner
```

### 3. Setup Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
BASE_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd Frontend
npm install
```

Create a `.env` file inside the Frontend folder:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/url` | Generate a short URL |
| GET | `/:shortId` | Redirect to original URL |

## Screenshots

### Home Page

![Home Page](screenshots/home.png)

### URL Shortening

![URL Shortening](screenshots/url-shortening.png)

## Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| BASE_URL | Backend base URL |
| FRONTEND_URL | Frontend application URL |
| VITE_BACKEND_URL | Backend URL used by frontend |

**Note:** Never upload `.env` files or database credentials to GitHub.

## Future Improvements

- User authentication and login.
- Custom short URL generation.
- URL click analytics.
- QR code generation.
- Expiration dates for shortened URLs.
- Dashboard to manage shortened links.

## Author

**Naitik Bansal**

B.Tech CSE Student | Software Developer

Built as a learning project to practice full-stack development, REST APIs, database integration, and React.js.
