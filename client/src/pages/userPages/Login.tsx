import React, { useState } from 'react'
import { Eye, EyeOff } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import Header from '../../components/Header'
import { useAppDispatch } from '../../store/hooks';
import userApi  from '../../api/userAxios';
import axios from "axios";

export default function Login() {

    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useAppDispatch();

    const [formSubmissionError, setFormSubmissionError] = useState("");
    
    interface LoginFormData {
        email: string;
        password: string;
    }
    const {register, handleSubmit, formState: {errors}} = useForm<LoginFormData>();

    const onSubmit: SubmitHandler<LoginFormData> = async function (formData){
        console.log(formData)
        try {
            setFormSubmissionError("");
            const response = await userApi.post("/user/login", formData);

            if (!response.data.success) {
                setFormSubmissionError(response.data.message);
                return;
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setFormSubmissionError(error.response?.data?.message);
            } else {
                console.log("error in |Login.tsx|=>", error);
            }
        }
    }
  return (
    <div className="min-h-screen bg-full-white">
        <Header />

        <main className="flex justify-center px-5 py-12">
            <div className="w-full max-w-md">
                <h1 className="mb-8 text-center text-3xl font-semibold text-metallic-black">
                    Welcome Back
                </h1>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-5 rounded-lg border border-light-gray p-6"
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
                        className="mt-2 rounded-md bg-metallic-black px-4 py-2.5 font-medium text-full-white transition hover:opacity-90"
                    >
                        Sign in
                    </button>
                </form>
            </div>
        </main>
    </div>
  )
}
