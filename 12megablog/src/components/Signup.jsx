import React, { useState } from 'react'
import authService from '../appwrite/auth'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../store/authSlice'
import { Button, Input, Logo } from './index.js'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'

function Signup() {

    const navigate = useNavigate()
    const [error, setError] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const dispatch = useDispatch()

    const { register, handleSubmit } = useForm()

   const create = async (data) => {

    setError("")

    try {

        const response = await authService.createAccount(data)

        if (response) {

            const userData = await authService.getCurrentUser()

            if (userData) {
                dispatch(login({ userData }))
                navigate("/")
            }
        }

    } catch (error) {
        setError(error.message)
    }
}
    return (

        <div className='flex items-center justify-center w-full min-h-screen bg-yellow-600 px-4'>

            <div className='mx-auto w-full max-w-lg bg-black text-yellow-600 rounded-3xl p-10 border-2 border-yellow-500 shadow-2xl'>

                {/* Logo */}
                <div className='mb-4 flex justify-center'>
                    <span className='inline-block w-full max-w-[120px]'>
                        <Logo width="100%" />
                    </span>
                </div>

                {/* Heading */}
                <h2 className='text-center text-3xl font-extrabold text-yellow-500'>
                    Create your account
                </h2>

                {/* Login link */}
                <p className="mt-3 text-center text-base text-yellow-600/80">
                    Already have an account?&nbsp;
                    <Link
                        to="/login"
                        className="font-semibold text-red-600 hover:text-red-700 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>

                {/* Error */}
                {error && (
                    <p className='text-red-500 mt-6 text-center font-medium'>
                        {error}
                    </p>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit(create)} className='mt-8'>

                    <div className='space-y-5'>

                        {/* Name */}
                        <Input
                            label="Full Name"
                            placeholder="Enter your name"
                            {...register("name", {
                                required: true
                            })}
                        />

                        {/* Email */}
                        <Input
                            label="Email"
                            placeholder="Enter your email"
                            type="email"
                            {...register("email", {
                                required: true,
                                validate: {
                                    matchPattern: (value) =>
                                        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Invalid email"
                                }
                            })}
                        />

                        {/* Password */}
                        <div className='relative'>

                            <Input
                                label="Password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                {...register("password", {
                                    required: true
                                })}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 bottom-3.5 text-xl text-yellow-500 hover:text-yellow-300"
                            >
                                {showPassword ? "👁️" : "🙈"}
                            </button>

                        </div>

                        {/* Button */}
                        <Button
                            type="submit"
                            className="w-full bg-red-600 hover:bg-red-700 text-black font-bold"
                        >
                            Create Account
                        </Button>

                    </div>

                </form>

            </div>

        </div>
    )
}

export default Signup