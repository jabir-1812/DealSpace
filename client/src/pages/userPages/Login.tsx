import React, { useState } from 'react'
import { Eye, EyeOff } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import Header from '../../components/Header'
import type {LoginRequest} from "../../types/auth.types";
import { loginUser } from '../../store/slices/authSlice';
import { useAppDispatch } from '../../store/hooks';
import toast from 'react-hot-toast';
import {Link, useNavigate} from "react-router-dom";
import GoogleLoginButton from '../../components/Button/GoogleLoginButton';

export default function Login() {

    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useAppDispatch();

    const [formSubmissionLoading, setFormSubmissionLoading] = useState(false);
    const [formSubmissionError, setFormSubmissionError] = useState("");
    
    const {register, handleSubmit, formState: {errors}} = useForm<LoginRequest>();

    const navigate=useNavigate();

    const onSubmit: SubmitHandler<LoginRequest> = async function (formData){
        
        try {
            setFormSubmissionLoading(true);
            setFormSubmissionError("")

            const result = await dispatch(loginUser(formData)).unwrap();
            console.log("result from thunk:", result);
            toast.success("success");
            navigate('/user/home', {replace: true})
        } catch (error) {
            console.log("error response from thunk: ", error)

           const errorMessage = typeof error === "string"
                ? error
                : "Sign in error";
            toast.error(errorMessage)
            setFormSubmissionError(errorMessage)
        }finally{
            setFormSubmissionLoading(false);
        }
            
        
    }
  return (
    <div className="min-h-screen bg-full-white">
        <Header />
        <main className="flex justify-center px-5 py-12">
            <div className="w-full max-w-md rounded-lg border border-light-gray p-6 flex flex-col gap-2">
                <h1 className="mb-8 text-center text-3xl font-semibold text-metallic-black">
                    Welcome Back
                </h1>

                {formSubmissionError && (
                    <div className='text-sm text-center border py-1 my-2 border-red-500 rounded bg-red-100 text-red-500'>Error: {formSubmissionError}</div>
                )}

                
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-5"
                >
                    {/* Email */}
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="email"
                            className="text-sm font-medium text-metallic-black"
                        >
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Enter a valid email address",
                                },
                            })}
                            placeholder="you@example.com"
                            className="rounded-md border border-light-gray px-3 py-2 text-metallic-black outline-none placeholder:text-cute-gray focus:border-metallic-black"
                        />

                        {errors.email && (
                            <p className="text-xs text-red-500">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="password"
                            className="text-sm font-medium text-metallic-black"
                        >
                            Password
                        </label>

                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                {...register("password", {
                                    required: "Password is required",
                                })}
                                placeholder="••••••••"
                                className="w-full rounded-md border border-light-gray px-3 py-2 pr-10 text-metallic-black outline-none placeholder:text-cute-gray focus:border-metallic-black"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-cute-gray hover:text-metallic-black"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                        </div>

                        {errors.password && (
                            <p className="text-xs text-red-500">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={formSubmissionLoading}
                        className={`mt-2 rounded-md bg-metallic-black px-4 py-2.5 font-medium text-full-white transition hover:opacity-90 ${formSubmissionLoading ? "cursor-not-allowed":"cursor-pointer"}`}
                    >
                        {formSubmissionLoading ? `Loading...`: 'Sign in'}
                    </button>
                </form>
                <div className='text-center'>or</div>
                <div>
                    <GoogleLoginButton/>
                </div>
                <div className='text-center'>Don't have account ? <Link to={'/user/register'}><span className='text-sky-500 whitespace-nowrap font-medium cursor-pointer hover:text-sky-700'>Create account</span></Link></div>
            </div>
            
        </main>
    </div>
  )
}
