<h1 align="center">🐶 Dog Adoption API</h1>

<p align="center">
A RESTful API built with <strong>Node.js</strong> and <strong>Express</strong> to manage dog adoption listings.
</p>

<p align="center">
🌐 <strong>Live API:</strong>  
<a href="https://dog-adoption-api.vercel.app">dog-adoption-api.vercel.app</a>
</p>

---

## 🚀 Features

- 📋 Get all dogs
- 🔍 Fetch dog details by ID
- 🐕 Filter dogs by availability
- 🧠 Structured temperament traits
- 🌍 Deployed on Vercel

---

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **REST API Architecture**
- **Vercel (Deployment)**

---

## 📂 API Endpoints

### 📌 Get All Dogs

```http
GET /
{
  "dogs": [ ... ]
}
📌 Get Dog by ID
GET /dogs/:id


### Example

GET /dogs/1

📌 Get Available Dogs
GET /dogs?available=true

📦 Installation (Local Setup)
git clone https://github.com/your-username/dog-adoption-api.git
cd dog-adoption-api
npm install
npm start


Server runs at:

http://localhost:3000

📁 Project Structure
dog-adoption-api/
│── dogs.js
│── index.js
│── package.json
│── README.md

🎯 Purpose

- This project demonstrates:

- Building REST APIs with Express

- Structuring JSON data

- Implementing filtering and routing

- Deploying backend applications to production
