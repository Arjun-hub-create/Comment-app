# Comment & Reply App

This is a full stack web app I built using React (Vite), Node.js with Express, and MongoDB. The app lets users post comments and reply to existing comments. Comments and replies are stored in a MongoDB database and fetched through a REST API.

---

## What the app does

- Users can enter their username and a comment and click Post Comment
- After posting, the comment appears in the list immediately
- Each comment has a Reply button — clicking it shows a reply input below that comment
- Replies show up under their parent comment with a vertical line on the left side
- Character limit of 200 on both comments and replies (counter shown live)
- Loading spinner shown while fetching comments
- Error message shown if the backend server is not running
- Show/Hide replies toggle on comments that have replies

---

## Folder structure

```
comment-app/
├── client/                   --> Frontend (Vite + React)
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
└── server/                   --> Backend (Node.js + Express)
    ├── index.js
    ├── commentModel.js
    ├── .env
    └── package.json
```

---

## MongoDB Setup

I used MongoDB Atlas (cloud) for this project.

1. Go to https://cloud.mongodb.com and sign up or log in
2. Create a free cluster
3. Under Database Access, create a database user with a username and password
4. Under Network Access, allow access from anywhere (0.0.0.0/0)
5. Click Connect on your cluster → Drivers → copy the connection string
6. Paste it in the `.env` file inside the server folder (see below)

The database name I used is `commentdb` and the collection is `comments`. MongoDB creates these automatically when the first document is saved.

---

## How to run the backend

Open a terminal and go into the server folder:

```
cd comment-app/server
```

Install the required packages:

```
npm install
```

Make sure the `.env` file has this (replace with your own Atlas URI if needed):

```
PORT=5000
MONGO_URI=mongodb+srv://arjun31874_db_user:ZWskUpboUBymm9Fp@cluster0.uspsf2h.mongodb.net/commentdb?retryWrites=true&w=majority&appName=Cluster0
```

Start the server:

```
npm start
```

You should see these two messages in the terminal:

```
Server running on http://localhost:5000
Connected to MongoDB
```

---

## How to run the frontend

Open a second terminal and go into the client folder:

```
cd comment-app/client
```

Install packages:

```
npm install
```

Start the development server:

```
npm run dev
```

Open your browser and visit:

```
http://localhost:3000
```

---

## API Endpoints

**POST /api/comments** — Add a comment or reply

Request body example:
```json
{
  "username": "Arjun",
  "text": "This is my comment",
  "parentId": null
}
```

For replies, set `parentId` to the `_id` of the parent comment. For top level comments set it to `null`.

---

**GET /api/comments** — Get all comments

Returns an array of all comment documents from MongoDB sorted by creation time.

---

## Database

- Database name: `commentdb`
- Collection name: `comments`
- Comments are stored as flat records. Replies are linked to their parent using the `parentId` field which holds the `_id` of the parent comment.

---

## Screenshots

**1. Adding a comment**

Fill in your username and comment text then click Post Comment. The form clears and the new comment appears in the list.

**2. Replying to a comment**

Click the Reply button under any comment. A small input appears below it where you can type your reply and submit it.

**3. Comments with replies**

Replies appear indented under the parent comment with a line on the left to show the thread structure.

*(screenshots to be added after running the app)*

---

## Tech stack

- Frontend: React 18, Vite, Axios
- Backend: Node.js, Express
- Database: MongoDB (Atlas), Mongoose

## Photos: 
- Refer the screenshost folder for photos 
