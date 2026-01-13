import React from 'react'

function Header() {
  return (
     <header className="bg-white shadow-md cursor-pointer">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-center text-indigo-600">CV Builder</h1>
          <p className="text-gray-600 mt-2 text-center">Create your professional resume in minutes</p>
          <p className="text-sm text-gray-500 mt-1 text-center">Fill in your details on the left, see live preview on the right</p>
        </div>
      </header>
  )
}

export default Header