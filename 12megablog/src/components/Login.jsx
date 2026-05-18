import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login as authLogin } from '../store/authSlice'
import { Button, Input, Logo } from './index'
import { useDispatch } from 'react-redux'
import authService from '../appwrite/auth'
import { useForm } from 'react-hook-form'

function Login() {

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { register, handleSubmit } = useForm()

    const [error, setError] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    const login = async (data) => {

        setError("")

        try {

            const session = await authService.login(data)

            if (session) {

               const rawUser = await authService.getCurrentUser();

if (rawUser) {
    const userData = {
        $id: rawUser.$id,
        name: rawUser.name,
        email: rawUser.email,
    };

    dispatch(authLogin(userData));
}

                navigate("/")
            }

        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className='flex items-center justify-center w-full min-h-screen bg-yellow-600 px-4'>

            <div className='mx-auto w-full max-w-lg bg-black text-yellow-600 rounded-3xl p-10 border-2 border-yellow-500 shadow-2xl backdrop-blur-md'>

                {/* Logo */}
                <div className='mb-4 flex justify-center'>
                    <span className='inline-block w-full max-w-30'>
                        <Logo width="100%" />
                    </span>
                </div>

                {/* Heading */}
                <h2 className='text-center text-3xl font-extrabold leading-tight text-yellow-500'>
                    Sign in to your account
                </h2>

                {/* Signup link */}
                <p className="mt-3 text-center text-base text-yellow-600/80">
                    Don&apos;t have an account?&nbsp;
                    <Link
                        to="/signup"
                        className="font-semibold text-red-600 transition-all duration-300 hover:text-red-700 hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>

                {/* Error */}
                {error && (
                    <p className='text-red-500 mt-6 text-center font-medium'>
                        {error}
                    </p>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit(login)} className='mt-8'>

                    <div className='space-y-5'>

                        {/* Email */}
                        <Input
                            label="Email: "
                            placeholder="Enter your email"
                            type="email"
                            {...register("email", {
                                required: true,
                                validate: {
                                    matchPatern: (value) =>
                                        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Email address must be valid",
                                }
                            })}
                        />

                        {/* Password */}
                        <div className='relative'>

                            <Input
                                label="Password: "
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                {...register("password", {
                                    required: true,
                                })}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 bottom-3.5 text-xl text-yellow-500 hover:text-yellow-300 transition-colors"
                                title={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? "👁️" : "🙈"}
                            </button>

                        </div>

                        {/* Login Button */}
                        <Button
                            type="submit"
                            className="w-full bg-red-600 text-black hover:bg-red-700 transition-all duration-300 font-bold"
                        >
                            Log in
                        </Button>

                    </div>

                </form>

            </div>

        </div>
    )
}

export default Login