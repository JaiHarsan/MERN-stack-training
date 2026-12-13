# 🎓 Student Management System | MERN Stack + RAG AI

### Manage Students. Understand Documents. Get Intelligent Answers.

A full-stack Student Management System built using the MERN stack and enhanced with **Retrieval-Augmented Generation (RAG)** to enable intelligent, document-based question answering using Google Gemini.

<p align="center">
  ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
  ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
  ![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
  ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
</p>

<p align="center">
  ![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
  ![RAG](https://img.shields.io/badge/RAG-AI%20Architecture-blue?style=for-the-badge)
  ![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?style=for-the-badge&logo=vercel)
  ![Render](https://img.shields.io/badge/Backend-Render-purple?style=for-the-badge)
</p>

---

## 🌟 Overview

The **Student Management System** is a full-stack web application designed to simplify student information management through a modern and responsive interface.

The project goes beyond traditional CRUD operations by introducing an additional **Retrieval-Augmented Generation (RAG) AI module**.

The RAG module allows users to upload PDF documents, extract their content, generate embeddings, and ask questions based on the uploaded information using Google Gemini.

Instead of relying only on a language model's general knowledge, the RAG workflow retrieves relevant information from uploaded documents and provides it as context for AI-generated answers.

### 💡 What Makes This Project Special?

- Full-stack student management application.
- REST API-based student operations.
- Separate RAG frontend and backend.
- PDF document processing and text extraction.
- Text embedding generation using Google Gemini.
- Document-based AI question answering.
- MongoDB Atlas integration.
- Independent frontend and backend deployments.

---

## 🚀 Core Features

### 👨‍🎓 1. Student Management

- Create and manage student records.
- Retrieve student information.
- Update existing student details.
- Delete student records.
- REST API integration.
- MongoDB-based data storage.

### 🤖 2. AI-Powered RAG System

- Upload PDF documents.
- Extract text from uploaded documents.
- Process document content for embedding generation.
- Generate embeddings using Google Gemini.
- Retrieve relevant document information.
- Generate context-aware AI responses.

### 📄 3. Document Processing

- PDF document parsing.
- Text extraction.
- Document preparation for embedding generation.
- Integration with the RAG backend.

### 🧠 4. Gemini AI Integration

- Google Gemini API integration.
- Embedding generation.
- Document-based question answering.
- Context-aware AI response generation.

### 🌐 5. Cloud Deployment

- Frontend hosting using Vercel.
- Backend hosting using Render.
- MongoDB Atlas cloud database.
- Separate deployment architecture for the RAG application.

---

## 🧠 Understanding RAG Architecture

**RAG stands for Retrieval-Augmented Generation.**

It combines information retrieval with Large Language Model generation.

Instead of asking an AI model to answer using only its pre-trained knowledge, RAG retrieves relevant information from external documents and supplies that information as context.

### 🔄 RAG Workflow

```mermaid
flowchart TD
    A["Upload PDF Document"] --> B["Extract PDF Text"]
    B --> C["Process Document Content"]
    C --> D["Generate Embeddings"]
    D --> E["Store Document Data and Embeddings"]

    F["User Question"] --> G["Generate Query Embedding"]
    G --> H["Retrieve Relevant Context"]

    E --> H
    H --> I["Provide Context to Gemini"]
    I --> J["Generate AI Answer"]
    J --> K["Display Answer to User"]
```

### Step-by-Step Explanation

1. **Document Upload:** The user uploads a PDF through the RAG frontend.
2. **Text Extraction:** The backend extracts readable text from the PDF.
3. **Text Processing:** The extracted content is prepared for embedding generation.
4. **Embedding Generation:** Gemini converts text into numerical vector representations.
5. **Storage:** Document information and embeddings are stored through the RAG application's data layer.
6. **User Query:** The user asks a question related to the uploaded document.
7. **Retrieval:** The system identifies relevant document context for the question.
8. **AI Generation:** The retrieved context is provided to Gemini.
9. **Response:** The generated answer is returned to the frontend.

---

## 🧰 Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| AI Integration | Google Gemini API |
| Embeddings | Gemini Embedding Models |
| Document Processing | PDF parsing |
| File Upload | Multer |
| Environment Configuration | dotenv |
| API Communication | REST APIs |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Version Control | Git, GitHub |

---

## 🏗️ Project Architecture

The project is organized into four applications:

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

### Application Responsibilities

| Application | Responsibility |
|---|---|
| `client` | Student Management user interface |
| `server` | Student management REST APIs |
| `ragfrontend` | Document upload and AI interaction interface |
| `ragbackend` | PDF processing, embeddings and RAG APIs |

The separate RAG application keeps the AI functionality organized independently from the main student management application.

---

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm
- [MongoDB Atlas](https://www.mongodb.com/atlas/)
- [Google AI Studio](https://aistudio.google.com/) API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/JaiHarsan/MERN-stack-training.git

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

Add any additional environment variables required by your backend.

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

Start the frontend:

```bash
npm run dev
```

> **Note:** The port numbers and environment variable names are example configurations. Verify them against your actual source code and package scripts before running the application.

---

## 🌐 Live Deployment

The main Student Management System is deployed using Vercel and Render.

| Component | Hosting Platform | URL |
|---|---|---|
| Main Frontend | Vercel | [Open Application](https://mern-stack-training.vercel.app/) |
| Main Backend | Render | [Backend Service](https://mern-backend-cnh9.onrender.com/) |
| Database | MongoDB Atlas | Cloud Database |
| RAG Frontend | Vercel | Add deployment URL |
| RAG Backend | Render | Add deployment URL |

### Deployment Architecture

```mermaid
flowchart TD
    U["Users"] --> MF["Vercel - Main Frontend"]
    U --> RF["Vercel - RAG Frontend"]

    MF --> MB["Render - Main Backend"]
    RF --> RB["Render - RAG Backend"]

    MB --> DB[("MongoDB Atlas")]
    RB --> DB
    RB --> AI["Google Gemini API"]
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

Recommended `.gitignore` entries:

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

Potential improvements:

- Advanced semantic search.
- Improved document chunking strategies.
- Source references in AI-generated answers.
- Support for additional document formats.
- Advanced student analytics.
- Role-based access improvements.
- RAG response evaluation.
- Expanded automated testing.

---

## 🎯 Key Learning Outcomes

Through this project, we explored concepts across full-stack and AI development:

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

<p align="center">
  <strong>Built with ❤️ using MERN Stack and Generative AI.</strong>
  <br/>
  <em>From managing student records to retrieving knowledge intelligently.</em>
  <br/><br/>
  ⭐ If you find this project interesting, consider giving the repository a star!
</p>
