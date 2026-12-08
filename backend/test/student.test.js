
import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";


// const agent = request.agent(app);
// let studentId;

// const testStudent = {
//     name: "Test Student",
//     email: "test@gmail.com",
//     department: "Computer Science",
//     age: 22,
//     password: "test123456",
//     imageUrl: "imageUrl",
//     imagePublicId: "imagePublicId"
// }


// beforeAll(async () => {
//     const login = await agent
//         .post("/api/students/login")
//         .set("Content-Type", "application/json")
//         .send({
//             email: process.env.TEST_EMAIL,
//             password: process.env.TEST_PASSWORD
//         });

//     console.log("Login status:", login.status);
//     console.log("Login response:", login.body);

//     expect(login.status).toBe(200);
// }, 30000);


// afterAll(async () => {
//     await mongoose.disconnect();
// }, 10000);


// Test database setup

beforeAll(async () => {
    // Connect to the test database before running tests
    await connectTestDB();
});

beforeEach(async () => {
    // Clear database before each test
    await clearTestDB();
});

afterAll(async () => {
    // Disconnect test database after all tests
    await closeTestDB();
});


// Student API Testing

describe("Student API Testing", () => {

    // GET - Fetch all students
    test("GET students", async () => {

        const response = await request(app)
            .get("/api/students");

        // Check response status
        expect(response.statusCode).toBe(200);

    });


    // POST - Create a new student
    test("POST student", async () => {

        const newStudent = {
            name: "somu",
            email: "somu@gmail.com",
            department: "CSE",
            age: 22,
            password: "somu@12345",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        const response = await request(app)
            .post("/api/students")
            .send(newStudent);

        // Check response status and success message
        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully");

        // Check created student details
        expect(response.body.data.name).toBe("somu");
        expect(response.body.data.email).toBe("somu@gmail.com");

    });


    // PUT - Update an existing student
    test("PUT student", async () => {

        // Step 1: Create a student first
        const newStudent = {
            name: "somu",
            email: "somu@gmail.com",
            department: "CSE",
            age: 22,
            password: "somu@12345",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        const createResponse = await request(app)
            .post("/api/students")
            .send(newStudent);

        // Check whether student was created successfully
        expect(createResponse.statusCode).toBe(201);

        // Step 2: Get the newly created student's ID
        const studentId = createResponse.body.data._id;

        // Step 3: Prepare updated student details
        const updateStudent = {
            name: "ramu",
            email: "ramu@gmail.com",
            department: "CSBS",
            age: 22,
            password: "ramu@12345",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        // Step 4: Send PUT request using student ID
        const updateResponse = await request(app)
            .put(`/api/students/${studentId}`)
            .send(updateStudent);

        // Step 5: Check update response status
        expect(updateResponse.statusCode).toBe(200);

        // Step 6: Check updated student details
        // PUT API returns the student object directly
        expect(updateResponse.body.name).toBe("ramu");
        expect(updateResponse.body.email).toBe("ramu@gmail.com");
        expect(updateResponse.body.department).toBe("CSBS");

    });


});


// describe("Student CRUD Testing", () => {

//     // POST - Add a student
//     test("POST - Add student", async () => {

//         const response = await agent
//             .post("/api/students")
//             .send(testStudent);

//         expect(response.status).toBe(201);
//         expect(response.body.message).toBe("Student created successfully");

//         studentId = response.body.data._id;

//     });

// });


// describe("Student API Testing", () => {

//     // GET - Check student API route
//     test("GET /api/student should return success", async () => {

//         const response = await request(app)
//             .get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("student api routes");

//     });


//     // GET - Check unauthorized response
//     test("GET /api/students should return 401", async () => {

//         const response = await request(app)
//             .get("/api/students");

//         expect(response.status).toBe(401);

//     });

// });
