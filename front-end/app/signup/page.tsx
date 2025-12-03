'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function SignUp() {
  const [userName, setUserName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const router = useRouter()

  const goToLoginPage = () => {
    router.push('/login')
  }
  

  const handleSubmit = () => {

  }


  return (

    <div className="flex justify-center items-center h-[80vh]">
      <form onSubmit={handleSubmit} className="bg-white w-[30%] h-max px-10 py-10 rounded-2xl shadow-2xl">
        <h1 className="text-center text-4xl mb-3">Sign Up</h1>
      <input
        type="text"
        placeholder="UserName"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        required
        className="w-full px-4 py-2 my-3 border rounded bg-gray-200"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full px-4 py-2 my-3 border rounded bg-gray-200"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="w-full px-4 py-2 my-3 border rounded bg-gray-200"
      />
      <button type="submit" className="w-full bg-blue-600 text-white py-2 my-3 rounded hover:bg-blue-700 cursor-pointer">
        Sign Up
      </button>
      <h1 className="text-center text-lg my-3">Already have an account? <span className=" text-blue-700 cursor-pointer" onClick={goToLoginPage}>Login</span></h1>
    </form>

    </div>
  )
}