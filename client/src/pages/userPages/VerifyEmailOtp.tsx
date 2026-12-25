import React, { useState } from 'react'
import Header from '../../components/Header'
import { useForm } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { useNavigate } from 'react-router-dom';
import { verifyRegistrationOtp } from '../../store/slices/authSlice';
import toast from 'react-hot-toast';

export default function VerifyEmailOtp() {
    const [formSubmissionLoading, setFormSubmissionLoading] = useState(false);
    const [formSubmissionError, setFormSubmissionError] = useState("");
    const {register, handleSubmit, formState: {errors}} = useForm();

    const dispatch = useAppDispatch();
    const userEmail=useAppSelector((state)=>state.auth.userEmail);
    const navigate = useNavigate();

    const onSubmit = async function (formData){
        try {
            setFormSubmissionLoading(true);
            setFormSubmissionError("")

            console.log("formdata:",formData)
            console.log("userEmail:", userEmail);
            const result = await dispatch(verifyRegistrationOtp({formData, userEmail})).unwrap();
            // console.log("result from thunk:", result)
            toast.success("success");
            // navigate("verify-email-otp", {replace: true})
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
        <Header/>
        <div className='text-4xl text-bold'>Verify Email OTP</div>
        <div className='text-red-500'>{formSubmissionError && formSubmissionError}</div>
        <div>
            <form action="" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <input type="number" placeholder='enter the OTP' 
                        {...register("otp", {
                            required: "OTP is required",
                        })}/>
                </div>
                <div>{errors.otp && errors.otp.message}</div>
                <div>
                    <button type='submit' disabled={formSubmissionLoading}>
                        {formSubmissionLoading ? "Signing up..." : "Sign up"}
                    </button>
                </div>
            </form>
        </div>
       </div> 
  )
}
