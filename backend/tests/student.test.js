
import request from "supertest";
import app from "../app.js";
import dotenv from "dotenv";
dotenv.config();

import {
  connectTestDB,
  clearTestDB,
  closeTestDB
} from "./setup.js";

beforeAll(async () => {
  await connectTestDB();
});

beforeEach(async () => {
  await clearTestDB();
});

afterAll(async () => {
  await closeTestDB();
});

describe("Student API Testing", () => {

  test("GET students", async () => {
    const response = await request(app).get("/api/students");

    expect(response.statusCode).toBe(200);
  });

  test("POST student", async () => {
    const newStudent = {
      name: "johan",
      email: "johan@gmail.com",
      department: "CSBS",
      age: 19,
      password: "johan123456",
      imageUrl: "imageUrl",
      imagePublicId: "imagePublicId"
    };

    const response = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Student created successfully");
  });

  test("PUT student", async () => {
    const newStudent = {
      name: "johan",
      email: "johan@gmail.com",
      department: "CSBS",
      age: 19,
      password: "johan123456",
      imageUrl: "imageUrl",
      imagePublicId: "imagePublicId"
    };

    const response = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(response.statusCode).toBe(201);

    const studentId = response.body.student._id;

    const updatedStudent = {
      name: "johan",
      email: "johan@gmail.com",
      department: "CSBS",
      age: 20
    };

    const updateResponse = await request(app)
      .put(`/api/students/${studentId}`)
      .send(updatedStudent);

    expect(updateResponse.statusCode).toBe(200);
  });

  test("DELETE student", async () => {
    const newStudent = {
      name: "johan",
      email: "johan@gmail.com",
      department: "CSBS",
      age: 19,
      password: "johan123456",
      imageUrl: "imageUrl",
      imagePublicId: "imagePublicId"
    };

    const response = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(response.statusCode).toBe(201);

    const studentId = response.body.student._id;

    const deleteResponse = await request(app)
      .delete(`/api/students/${studentId}`);

    expect(deleteResponse.statusCode).toBe(200);
  });

});
