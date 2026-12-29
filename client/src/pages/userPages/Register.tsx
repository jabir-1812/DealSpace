import React, { useState } from 'react'
import { Eye, EyeOff } from "lucide-react";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";
import Header from '../../components/Header';
import type {RegisterRequest} from "../../types/auth.types";
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { requestRegistrationOtp } from '../../store/slices/authSlice';
import toast from 'react-hot-toast';
import {useNavigate} from "react-router-dom";
import GoogleLoginButton from '../../components/Button/GoogleLoginButton';

export default function Register() {
    const userData=useAppSelector((state)=>state.auth.userData)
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
  return (
    <div>
        <Header />
        <div>Sign up</div>
        <div className='text-red-500'>
            {formSubmissionError && <div>{formSubmissionError}</div>}
        </div>
        <form action="" onSubmit={handleSubmit(onSubmit)}>

            <div>
                <label htmlFor="">Email</label>
            </div>
            <div>
                <input 
                    type="email" 
                    {...register("email", {
                        required: "Email is required", 
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                        }
                    })} />
            </div>
            <div className='text-red-500'>
                {errors.email && errors.email.message}
            </div>

            <div>
                <label htmlFor="">Password</label>
            </div>
            <div>
                <input 
                    type={showPassword ? "text" : "password"}
                    {...register("password", {
                        required: "Password is required",
                        minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                        },
                    })}
                />
                <button type='button' onClick={()=>setShowPassword(!showPassword)}>
                    {showPassword ? (
                        <EyeOff size={18} />
                    ) : (
                        <Eye size={18} />
                    )}
                </button>
            </div>
            <div className='text-red-500'>
                {errors.password && errors.password.message}
            </div>

            <div>
                <label htmlFor="">Confirm Password</label>
            </div>
            <div>
                <input
                    type={showConfirmPassword ? "text" : "password"}
                    {...register("confirmPassword", {
                        required: "Please confirm your password",
                        validate: (value) =>
                            value === password || "Passwords do not match",
                    })}
                />
                <button type='button' onClick={()=>setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? (
                        <EyeOff size={18} />
                    ) : (
                        <Eye size={18} />
                    )}
                </button>
            </div>
            <div className='text-red-500'>
                {errors.confirmPassword && errors.confirmPassword.message}
            </div>

            <div>
                <button type='submit' disabled={formSubmissionLoading}>
                    {formSubmissionLoading ? "Signing up..." : "Sign up"}
                </button>
            </div>
        </form>
        <div>
            <GoogleLoginButton/>
        </div>
        <div className='bg-green-200'>
            {userData ? <div>{userData.email} ----{userData._id}</div> : <div>No user data</div>}
        </div>
    </div>
  )
}
