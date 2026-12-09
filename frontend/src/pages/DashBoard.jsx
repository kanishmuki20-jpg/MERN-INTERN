import React from 'react'
import StudentCard from '../components/StudentCard'
import {Button} from "@/components/ui/button"
import Studentdetails from '../components/Studentdetails'
import StudentForm from '../components/StudentForm'
import { useEffect, useState } from 'react'
import socket from '../services/socket'
function DashBoard() {
//   const [Students, setStudents] = useState([]);

//   useEffect(() => {
//     document.title = "Student count " + Students.length
//   }, [Students.length])

//   const addStudent = (student) => {
//     setStudents([...Students, student]);
//   };

//   return (
//     <>
//       <h1>Dashboard</h1>
//       <p>StudentForm count: {Students.length}</p>

//       <StudentForm addOn={addStudent}/>

//       {Students.map((s, index) => (
//         <Studentdetails key={index} {...s}/>
//       ))}
//     </>
//   )


return (
  <div>
    <h1>Student Dashboard</h1>
    <p>Welcome to student management system</p>
    <p>check the browser console for socket connection details</p>
  </div>
);
}

export default DashBoard;