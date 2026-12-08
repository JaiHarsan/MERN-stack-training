    import dns from "node:dns";

    dns.setServers(["8.8.8.8", "8.8.4.4"]);

    import dotenv from "dotenv";
    import { createServer } from "node:http";
    import { Server } from "socket.io";

    dotenv.config()

    import app from "./app.js";
    import connectDB from "./config/db.js";
    import socketAuth from "./middleware/socketAuth.js";

    const PORT = process.env.PORT;

    const server = createServer(app)

    
    const io = new Server(server, {                     //io => server object
        cors: {
            origin: [
                "http://localhost:5173",
                "http://localhost:5174"
            ],
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    io.use(socketAuth);

    // When frontend connects
    io.on("connection", (socket) => {
        console.log("User connected!");
        console.log("Socket ID:", socket.id);

        // When frontend disconnects
        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });
    });




    async function startServer(){
        await connectDB()

        server.listen(PORT,()=>{
            console.log(`Server running on Port ${PORT}`)
        });

    }
    startServer();
    