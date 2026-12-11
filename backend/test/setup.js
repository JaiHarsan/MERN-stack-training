
import dns from "node:dns";

// Fix Node.js DNS resolution for MongoDB Atlas
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import mongoose from "mongoose";

// Connect to MongoDB test database
export const connectTestDB = async () => {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
        throw new Error("MONGO_URI is missing");
    }

    await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 10000
    });

    console.log("Test database connected");
};

// Clear test data before each test
export const clearTestDB = async () => {
    const collections = mongoose.connection.collections;

    for (const collectionName of Object.keys(collections)) {
        await collections[collectionName].deleteMany({});
    }

    console.log("Test collections cleared");
};

// Disconnect after all tests
export const closeTestDB = async () => {
    await mongoose.disconnect();

    console.log("Test database disconnected");
};
