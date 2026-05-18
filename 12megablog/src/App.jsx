import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Outlet } from "react-router-dom"
import './App.css'
import authService from "./appwrite/auth"
import { login, logout } from "./store/authSlice"
import { header as Header, footer as Footer } from './components'
import Login from "./components/Pages/Login.jsx";
import { login as authLogin } from "./store/authSlice";

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(authLogin(userData))
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [])

  return !loading ? (
    <div className="min-h-screen flex flex-col bg-yellow-500 text-black text-base leading-relaxed">

      <Header />

      <main className="flex-grow w-full max-w-6xl mx-auto px-4 py-6 text-lg">
        <Outlet />
      </main>

      <Footer />

    </div>
  ) : null
}

export default App