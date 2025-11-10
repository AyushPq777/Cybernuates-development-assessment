# 🧠 Cybernuates Development Assessment - Interactive User Relationship & Hobby Network

This is a **MERN (MongoDB, Express, React, Node.js)** project that allows you to manage users and their connections visually as a graph and add/remove friends functionality.

It includes **CRUD operations** and **core MVP features** for user creation, update, deletion, and relationship linking.

---

## 🚀 Features

- ➕ Create a new user  
- 📋 View all users  
- ✏️ Update user details  
- ❌ Delete a user  
- 🔗 Link one user as a friend to another  
- 🔗 Remove one user as a friend  
- 🌐 Graph visualization of users and connections  

---

## 🏗 Tech Stack

- **Frontend:** React, React Flow Renderer, Axios, Context API  
- **Backend:** Node.js, Express.js, MongoDB, Mongoose  
- **Database:** MongoDB

---

## Folder Structure

Cybernuates-development-assessment/
├── backend/
│ ├── src/
│ │ ├── models/ # Mongoose models (User schema)
│ │ ├── routes/ # API routes (users, graph)
│ │ └── server.js # Express app server setup
│ └── .env.example # Environment variables example
├── frontend/
│ ├── src/
│ │ ├── api/ # Axios API calls
│ │ ├── context/ # GlobalContext for state management
│ │ └── components/ # React components (Graph, User list, etc.)
│ ├── package.json
│ └── vite.config.js
└── README.md # Project documentation (this file)

---


---

## Setup Instructions

### Clone the repository
```bash
git clone https://github.com/AyushPq777/Cybernuates-development-assessment.git
cd Cybernuates-development-assessment

---

Backend setup: 

cd backend
npm install
npm start
---

.env setup

PORT=5000
MONGO_URI=mongodb://localhost:27017/Mycollection

Server runs at http://localhost:5000
---

Frontend setup:

cd frontend
npm install
npm run dev

Frontend runs at http://localhost:5173
---

API Endpoints
| Method | Endpoint | Description |
|--------|---------|-------------|
| GET    | /api/users | Get all users |
| POST   | /api/users | Create a new user |
| PUT    | /api/users/:id | Update a user |
| DELETE | /api/users/:id | Delete a user |
| POST   | /api/users/:friendId/link | Link one user as a friend to another |
| DELETE | /api/users/:friendId/unlink | Remove one user as a friend |
| GET    | /api/graph/graph | Get all nodes & links for graph visualization |
---

Example response:
{
  "nodes": [
    { "id": "101", "username": "Ayush", "age": 22, "popularityScore": 8 },
    { "id": "102", "username": "Ravi", "age": 25, "popularityScore": 6 }
  ],
  "links": [
    { "id": "101-102", "source": "101", "target": "102" }
  ]
}

---
Frontend Overview:

GlobalContext stores all global data:

nodes (graph nodes)

edges (friend connections)

users (list of users)

loading (status)

It fetches data from backend using fetchGraph() and fetchUsers().
Graph component renders nodes and edges using React Flow Renderer, colors nodes dynamically based on popularityScore, and positions nodes randomly for temporary layout.

Example usage:

<ReactFlow nodes={flowNodes} edges={edges} fitView>
  <MiniMap />
  <Controls />
</ReactFlow>

-----

