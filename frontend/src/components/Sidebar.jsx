
import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='w-48 bg-gray-200 p-5 flex flex-col min-h-screen'>
      <h2 className="font-bold">Menu</h2>

      <Link to="/" className='text-lg font-bold mt-4'>Dashboard</Link>
      <Link to="/login" className='mt-2'>Login</Link>
      <Link to="/register" className='mt-2'>Register</Link>
      <Link to="/about" className='mt-2'>About</Link>
      <Link to="/student" className='mt-2'>Students</Link>
      <Link to="/ai-chat" className='mt-2 font-semibold text-blue-600'>
        AI Chat
      </Link>
      <Link to="/setting" className='mt-2'>Settings</Link>
      <Link to="/crash" className='mt-2'>Crash Test</Link>
    </div>
  )
}

export default Sidebar
