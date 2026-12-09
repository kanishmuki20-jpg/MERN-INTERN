import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const allowedDomain = "https://jsonplaceholder.typicode.com"

const api = axios.create({
    baseURL: allowedDomain
})

// Domain Whitelisting
api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL)

    if (url.origin !== allowedDomain) {
        throw new Error("Request to unallowed domain")
    }
    return config
})

const Students = () => {
    const [students, setStudents] = useState([])
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')

    const getstudents = async () => {
        try {
            const response = await api.get("/users")
            setStudents(response.data)
        } catch (error) {
            console.error("Error Fetching students", error)
        }
    }
    const updatestudents = async (id) => {
    try {
        const response = await api.put(`/users/${id}`, {
            name: name,
            email: email
        });

        setStudents(
            students.map((student) =>
                student.id === id ? response.data : student
            )
        );
    } catch (error) {
        console.error("Error Updating student", error);
    }
};

    const addstudents = async () => {
        try {
            const response = await api.post("/users", { name, email })
            setStudents([...students, response.data])
            setName('')
            setEmail('')
        } catch (error) {
            console.error("Error Adding student", error)
        }
    }
    return (
        <div>
            <p>Students data</p>
            <p>Student Name</p>
            <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br /><br />
            <p>Student Email</p>
            <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />
            <button onClick={addstudents}>Add Students</button>
            <br /><br />
            <button onClick={getstudents}>Get Students</button>
            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                       {student.id} - {student.name} - {student.email}
                       <br/>
                        <button onClick={() => {setName(student.name);
                         setEmail(student.email);
                          }}>Edit</button>
                        <button onClick={() => updatestudents(student.id)}>Update</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Students