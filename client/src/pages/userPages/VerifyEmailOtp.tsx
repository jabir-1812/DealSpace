import React, { useEffect, useState } from 'react'
import Header from '../../components/Header'
import { useForm } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { useNavigate } from 'react-router-dom';
import { resendRegistrationOtp, verifyRegistrationOtp } from '../../store/slices/authSlice';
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

    const [timeLeft, setTimeLeft] = useState(60);
    const [isResending, setIsResending] = useState(false);

    const handleResendOtp = async () => {
        if (timeLeft > 0 || isResending) {
            return;
        }

        try {
            setIsResending(true);

            // Call your resend OTP API here
            // await userApi.post("/resend-otp", { email });
            const result = await dispatch(resendRegistrationOtp(userEmail)).unwrap();

            console.log("result from thunk resend OTP:", result)
            toast.success("success");

            setTimeLeft(60);
        } catch (error) {
            console.error("Failed to resend OTP", error);
            // console.log(error)
            // console.log("error response from thunk", error);
            const errorMessage = typeof error === "string"
                ? error
                : "Failed to resend OTP";
            toast.error(errorMessage)
            setFormSubmissionError(errorMessage)
        } finally {
            setIsResending(false);
            setFormSubmissionLoading(false);
        }
    };

    useEffect(() => {
        if (timeLeft === 0) {
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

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
        <div></div>
        <div className="mt-4 text-center">
            {timeLeft > 0 && (
                <p className="mb-2 text-sm text-gray-500">
                    Resend OTP in{" "}
                    <span className="font-semibold">
                        00:{String(timeLeft).padStart(2, "0")}
                    </span>
                </p>
            )}

            <button
                type="button"
                onClick={handleResendOtp}
                disabled={timeLeft > 0 || isResending}
                className={`text-sm font-medium ${
                    timeLeft > 0 || isResending
                        ? "cursor-not-allowed text-gray-400"
                        : "text-blue-600 hover:underline"
                }`}
            >
                {isResending ? "Resending..." : "Resend OTP"}
            </button>
        </div>
       </div> 
  )
}
