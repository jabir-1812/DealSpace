import React, { useState } from 'react'
import { Eye, EyeOff } from "lucide-react";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";
import Header from '../../components/Header';
import type {RegisterRequest} from "../../types/auth.types";
import { useAppDispatch } from '../../store/hooks';
import { requestRegistrationOtp } from '../../store/slices/authSlice';
import toast from 'react-hot-toast';
import {Link, useNavigate} from "react-router-dom";
import GoogleLoginButton from '../../components/Button/GoogleLoginButton';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    

    const {register, handleSubmit, formState: {errors}, control} = useForm<RegisterRequest>();

    const password = useWatch({
        control,
        name: "password"
    });
    const [formSubmissionLoading, setFormSubmissionLoading] = useState(false);
    const [formSubmissionError, setFormSubmissionError] = useState("");

    const dispatch = useAppDispatch();
    const navigate = useNavigate();


    const onSubmit: SubmitHandler<RegisterRequest> = async function (formData){
        try {
            setFormSubmissionLoading(true);
            setFormSubmissionError("")
            // console.log(formData)
            const result = await dispatch(requestRegistrationOtp(formData)).unwrap();
            // console.log("result from thunk:", result)
            toast.success("success");
            navigate("verify-email-otp", {replace: true})
        } catch (error) {
            // console.log(error)
            // console.log("error response from thunk", error);
            const errorMessage = typeof error === "string"
                ? error
                : "Sign up error";
            toast.error(errorMessage)
            setFormSubmissionError(errorMessage)
        }finally{
            setFormSubmissionLoading(false);
        }
    }
//   return (
//     <div>
//         <Header />
//         <div>Sign up</div>
//         <div className='text-red-500'>
//             {formSubmissionError && <div>{formSubmissionError}</div>}
//         </div>
//         <form action="" onSubmit={handleSubmit(onSubmit)}>

//             <div>
//                 <label htmlFor="">Email</label>
//             </div>
//             <div>
//                 <input 
//                     type="email" 
//                     {...register("email", {
//                         required: "Email is required", 
//                         pattern: {
//                             value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                             message: "Enter a valid email address",
//                         }
//                     })} />
//             </div>
//             <div className='text-red-500'>
//                 {errors.email && errors.email.message}
//             </div>

//             <div>
//                 <label htmlFor="">Password</label>
//             </div>
//             <div>
//                 <input 
//                     type={showPassword ? "text" : "password"}
//                     {...register("password", {
//                         required: "Password is required",
//                         minLength: {
//                             value: 6,
//                             message: "Password must be at least 6 characters",
//                         },
//                     })}
//                 />
//                 <button type='button' onClick={()=>setShowPassword(!showPassword)}>
//                     {showPassword ? (
//                         <EyeOff size={18} />
//                     ) : (
//                         <Eye size={18} />
//                     )}
//                 </button>
//             </div>
//             <div className='text-red-500'>
//                 {errors.password && errors.password.message}
//             </div>

//             <div>
//                 <label htmlFor="">Confirm Password</label>
//             </div>
//             <div>
//                 <input
//                     type={showConfirmPassword ? "text" : "password"}
//                     {...register("confirmPassword", {
//                         required: "Please confirm your password",
//                         validate: (value) =>
//                             value === password || "Passwords do not match",
//                     })}
//                 />
//                 <button type='button' onClick={()=>setShowConfirmPassword(!showConfirmPassword)}>
//                     {showConfirmPassword ? (
//                         <EyeOff size={18} />
//                     ) : (
//                         <Eye size={18} />
//                     )}
//                 </button>
//             </div>
//             <div className='text-red-500'>
//                 {errors.confirmPassword && errors.confirmPassword.message}
//             </div>
//             <div>
//                 <button type='submit' disabled={formSubmissionLoading} className={`${formSubmissionLoading ? "cursor-not-allowed":"cursor-pointer"}`}>
//                     {formSubmissionLoading ? "Signing up..." : "Sign up"}
//                 </button>
//             </div>
//         </form>
//             <div>or</div>
//         <div>
//             <GoogleLoginButton/>
//         </div>
//         <div className='text-center'>Already have account ? <Link to={'/user/login'}><span className='text-sky-500 whitespace-nowrap font-medium cursor-pointer hover:text-sky-700'>Sign-in</span></Link></div>
//     </div>
//   )
// }
    return (
        <div className="min-h-screen">
            <Header />

            <main className="mx-auto w-full max-w-md px-5 py-5 border rounded border-black/20 my-10">
                <h1 className="mb-5 text-center text-3xl font-semibold tracking-tight">Sign up</h1>

                {formSubmissionError && (
                    <div role="alert" className="mb-5 rounded-lg border border-red-400/50 bg-red-400/10 px-4 py-2 text-red-400">
                        {formSubmissionError}
                    </div>
                )}

                <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-2">
                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            aria-invalid={!!errors.email}
                            className="placeholder:text-cute-gray w-full rounded-lg border border-cute-gray/50 bg-transparent px-4 py-2 outline-none transition-colors hover:border-cute-gray focus:border-black focus:ring-1 focus:ring-full-white aria-invalid:border-red-400"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Enter a valid email address",
                                }
                            })}
                        />
                        {errors.email && <p className="mt-1.5 text-sm text-red-400">{errors.email.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="new-password"
                                placeholder="••••••••"
                                aria-invalid={!!errors.password}
                                className="placeholder:text-cute-gray w-full rounded-lg border border-cute-gray/50 bg-transparent py-2 pl-4 pr-12 outline-none transition-colors hover:border-cute-gray focus:border-black focus:ring-1 focus:ring-full-white aria-invalid:border-red-400"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Password must be at least 6 characters",
                                    },
                                })}
                            />
                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 flex cursor-pointer items-center rounded-r-lg px-4 text-cute-gray hover:text-black/50"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.password && <p className="mt-1.5 text-sm text-red-400">{errors.password.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium">Confirm Password</label>
                        <div className="relative">
                            <input
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                autoComplete="new-password"
                                placeholder="••••••••"
                                aria-invalid={!!errors.confirmPassword}
                                className="placeholder:text-cute-gray w-full rounded-lg border border-cute-gray/50 bg-transparent py-2 pl-4 pr-12 outline-none transition-colors hover:border-cute-gray focus:border-black focus:ring-1 focus:ring-full-white aria-invalid:border-red-400"
                                {...register("confirmPassword", {
                                    required: "Please confirm your password",
                                    validate: (value) =>
                                        value === password || "Passwords do not match",
                                })}
                            />
                            <button
                                type="button"
                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute inset-y-0 right-0 flex cursor-pointer items-center rounded-r-lg px-4 text-cute-gray hover:text-black/50"
                            >
                                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.confirmPassword && <p className="mt-1.5 text-sm text-red-400">{errors.confirmPassword.message}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={formSubmissionLoading}
                        className="w-full cursor-pointer rounded-lg bg-metallic-black py-3 font-semibold text-full-white  hover:opacity-90  disabled:cursor-not-allowed disabled:bg-cute-gray"
                    >
                        {formSubmissionLoading ? "Signing up..." : "Sign up"}
                    </button>
                </form>

                <div className="my-3 flex items-center gap-4 text-sm">
                    <span className="h-px flex-1 bg-cute-gray/50" />
                    or
                    <span className="h-px flex-1 bg-cute-gray/50" />
                </div>

                <div>
                    <GoogleLoginButton />
                </div>

                <p className="mt-3 text-center text-sm text-black/70">
                    Already have an account?{" "}
                    <Link to="/user/login" className="whitespace-nowrap font-medium text-sky-500 underline underline-offset-4 hover:text-sky-700">
                        Sign in
                    </Link>
                </p>
            </main>
        </div>
    )
}
