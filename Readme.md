# 🎓 Student Management System — MERN Stack + RAG AI

\<p align="center">   \<strong>Manage Students. Understand Documents. Get Intelligent Answers.\</strong>   \<br/>   A full-stack Student Management System enhanced with Retrieval-Augmented Generation (RAG) for intelligent document-based question answering. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB](https://img.shields.io/badge/React-20232A?style=for-the-badge\&logo=react\&logoColor=61DAFB)" alt="React"/>   \<img src="[https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white)" alt="Node.js"/>   \<img src="[https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white](https://img.shields.io/badge/Express.js-000000?style=for-the-badge\&logo=express\&logoColor=white)" alt="Express"/>   \<img src="[https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)" alt="MongoDB"/>   \<img src="[https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge\&logo=vite\&logoColor=white)" alt="Vite"/> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge\&logo=googlegemini\&logoColor=white)" alt="Google Gemini"/>   \<img src="[https://img.shields.io/badge/RAG-AI%20Architecture-blue?style=for-the-badge](https://img.shields.io/badge/RAG-AI%20Architecture-blue?style=for-the-badge)" alt="RAG"/>   \<img src="[https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge\&logo=cloudinary\&logoColor=white)" alt="Cloudinary"/>   \<img src="[https://img.shields.io/badge/Deployed-Vercel%20%7C%20Render-black?style=for-the-badge](https://img.shields.io/badge/Deployed-Vercel%20%7C%20Render-black?style=for-the-badge)" alt="Deployment"/> \</p>

---

## 🌟 Overview

The **Student Management System** is a full-stack web application built using the MERN stack to simplify student information management through a modern and responsive interface.

The project goes beyond traditional student CRUD operations by introducing an additional **Retrieval-Augmented Generation (RAG) AI module**.

The RAG module allows users to upload documents, process their content, generate embeddings, and ask questions based on the uploaded information using Google Gemini.

Instead of relying only on a language model's general knowledge, the RAG workflow retrieves relevant information from the uploaded documents to provide context-aware answers.

### 💡 What makes this project different?

- Full-stack student management application.
- REST API-based student operations.
- Separate RAG backend and frontend applications.
- PDF document processing.
- Text embeddings using Google Gemini.
- Document-based AI question answering.
- MongoDB Atlas integration.
- Independent frontend and backend deployments.

---

## 🚀 Core Features

### 👨‍🎓 1. Student Management System

- Manage student information.
- Create and retrieve student records.
- Update existing student details.
- Delete student records.
- Communicate with the backend through REST APIs.
- Store student information in MongoDB.

### 🤖 2. AI-Powered RAG System

An additional AI module built around the Retrieval-Augmented Generation architecture.

**Key capabilities:**

- Upload PDF documents.
- Extract text from uploaded documents.
- Process document content for AI retrieval.
- Generate vector embeddings using Google Gemini.
- Use document context to answer user questions.
- Integrate an AI-powered question-answering workflow.

### 📄 3. Document Processing

- PDF document parsing.
- Text extraction.
- Document preparation for embedding generation.
- Integration between document processing and the RAG backend.

### 🧠 4. Gemini AI Integration

- Google Gemini API integration.
- Embedding generation.
- Context-aware question-answering workflow.
- AI responses based on retrieved document information.

### 🌐 5. Full-Stack Deployment

- Frontend hosting through Vercel.
- Backend hosting through Render.
- MongoDB Atlas cloud database.
- Separate deployment architecture for the RAG application.

---

## 🧠 Understanding the RAG Architecture

**RAG stands for Retrieval-Augmented Generation.**

It is an AI architecture that combines information retrieval with Large Language Model generation.

Instead of asking an AI model to answer using only its pre-trained knowledge, RAG provides relevant information retrieved from external documents as context.

### 🔄 RAG Workflow

```mermaid
flowchart TD
    A[Upload PDF Document] --> B[PDF Text Extraction]
    B --> C[Text Processing]
    C --> D[Generate Embeddings]
    D --> E[Store Document Data]
    F[User Question] --> G[Generate Query Embedding]
    G --> H[Retrieve Relevant Context]
    E --> H
    H --> I[Send Context to Gemini]
    I --> J[Generate Answer]
    J --> K[Display Response]
```

### Step-by-step explanation

**1. Document Upload**

The user uploads a PDF document through the RAG frontend.

**2. Text Extraction**

The backend extracts readable text from the uploaded PDF using PDF parsing functionality.

**3. Text Processing**

The extracted document content is prepared for embedding generation.

**4. Embedding Generation**

Google Gemini embedding models convert text into numerical vector representations.

**5. Storage**

The processed document information and embeddings are handled through the MongoDB-backed RAG application.

**6. User Query**

The user asks a question related to the uploaded document.

**7. Retrieval**

The system uses the query representation to identify relevant document context.

**8. AI Generation**

The retrieved context is provided to Gemini to generate a response.

**9. Response**

The generated answer is returned to the user through the RAG frontend.

---

## 🧰 Technology Stack

| Category                  | Technologies            |
| ------------------------- | ----------------------- |
| Frontend                  | React.js, Vite          |
| Backend                   | Node.js, Express.js     |
| Database                  | MongoDB Atlas           |
| ODM                       | Mongoose                |
| AI Model Integration      | Google Gemini API       |
| Embeddings                | Gemini Embedding Models |
| Document Processing       | PDF parsing             |
| File Upload               | Multer                  |
| Environment Configuration | dotenv                  |
| API Communication         | REST APIs               |
| Frontend Hosting          | Vercel                  |
| Backend Hosting           | Render                  |
| Version Control           | Git, GitHub             |

---

## 🏗️ Project Architecture

The project is divided into four independently organized applications.

```text
Student-Management-System/
│
├── client/                 # Main React frontend
│
├── server/                 # Main Express backend
│
├── ragfrontend/            # RAG React frontend
│
├── ragbackend/             # RAG Express backend
│
├── .gitignore
└── README.md
```

### Application responsibilities

| Application   | Responsibility                               |
| ------------- | -------------------------------------------- |
| `client`      | Student Management user interface            |
| `server`      | Student management REST APIs                 |
| `ragfrontend` | Document upload and AI interaction interface |
| `ragbackend`  | PDF processing, embeddings and RAG APIs      |

Keeping the RAG application separate from the main student management application makes the AI functionality easier to organize and deploy independently.

---

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have:

- [Node.js](https://nodejs.org/)
- npm
- [MongoDB Atlas](https://www.mongodb.com/atlas/)
- [Google AI Studio](https://aistudio.google.com/) API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/MERN-stack-training.git

cd MERN-stack-training
```

### 2. Main Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Add any other environment variables required by your existing backend.

Start the backend:

```bash
npm run dev
```

### 3. Main Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

### 4. RAG Backend Setup

Open another terminal:

```bash
cd ragbackend
npm install
```

Create a `.env` file inside `ragbackend`.

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Start the RAG backend:

```bash
npm run dev
```

### 5. RAG Frontend Setup

Open another terminal:

```bash
cd ragfrontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5001
```

Start the RAG frontend:

```bash
npm run dev
```

**Note:** The port numbers and environment variable names above are example configurations. Match them with the actual values used in your application code and package scripts.

---

## 🌐 Live Deployment

The main Student Management System is deployed using Vercel and Render.

| Component     | Hosting Platform | URL                                                         |
| ------------- | ---------------- | ----------------------------------------------------------- |
| Main Frontend | Vercel           | [Open Application](https://mern-stack-training.vercel.app/) |
| Main Backend  | Render           | [Backend Service](https://mern-backend-cnh9.onrender.com)   |
| Database      | MongoDB Atlas    | Cloud Database                                              |
| RAG Frontend  | Vercel           | Add deployment URL                                          |
| RAG Backend   | Render           | Add deployment URL                                          |

### Deployment Architecture

```mermaid
flowchart TD
    A[Users] --> B[Vercel - Main Frontend]
    A --> C[Vercel - RAG Frontend]
    B --> D[Render - Main Backend]
    C --> E[Render - RAG Backend]
    D --> F[MongoDB Atlas]
    E --> F
    E --> G[Google Gemini API]
```

---

## 🔐 Environment Variables & Security

Never expose sensitive credentials in your GitHub repository.

- Keep `.env` files private.
- Never commit Gemini API keys.
- Never expose MongoDB credentials.
- Configure CORS for trusted frontend origins.
- Validate uploaded files on the backend.
- Use environment variables for production configuration.

Example `.gitignore` entries:

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
coverage/
uploads/
```



## 🛣️ Future Enhancements

Potential improvements for future development:

- Semantic search optimization.
- Improved document chunking strategies.
- Source references in AI-generated answers.
- Support for additional document formats.
- Advanced student analytics.
- Role-based access improvements.
- Improved RAG response evaluation.
- Automated testing for all application modules.

---

## 🎯 Key Learning Outcomes

Through this project, we explored and implemented concepts across multiple areas of full-stack and AI development:

- MERN stack application development.
- REST API design and integration.
- MongoDB database operations.
- React frontend development.
- PDF document processing.
- Text embeddings and vector representations.
- Retrieval-Augmented Generation architecture.
- Gemini API integration.
- Full-stack application deployment.
- Environment configuration and API security.

---

## 🤝 Contributing

Contributions and suggestions are welcome!

1. Fork this repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes.

```bash
git commit -m "feat: add your feature"
```

4. Push your branch.

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request.

---

## 👨‍💻 Author

**Jai Harsan S**

B.Tech — Computer Science and Business Systems
Sri Eshwar College of Engineering

- GitHub: [@JaiHarsan](https://github.com/JaiHarsan)
- LinkedIn: [Jai Harsan](https://www.linkedin.com/in/jai-harsan-s/)

---

## 📄 License

Add a `LICENSE` file to define how this project may be used, modified, and distributed.

---

\<p align="center">
&#x20; \<strong>Built with ❤️ using MERN Stack and Generative AI.\</strong>
&#x20; \<br/>
&#x20; \<em>From managing student records to retrieving knowledge intelligently.\</em>
&#x20; \<br/>\<br/>
&#x20; ⭐ If you find this project interesting, consider giving the repository a star!
\</p>
