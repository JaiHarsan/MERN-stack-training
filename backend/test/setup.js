import mongoose, { mongo } from "mongoose";

export const connectTestDB = async () => {
    await mongoose.connect(
        "mongodb://localhost:27017/SMS"
    )
    console.log("Test database connected")
}

export const clearTestDB = async () => {
    await mongoose.connection.dropDatabase();
}

export const closeTestDB = async () => {
    await mongoose.disconnect();
    console.log("Test database disconnected")
}

