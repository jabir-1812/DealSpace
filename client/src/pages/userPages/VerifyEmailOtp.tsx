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
            navigate("/user/home", {replace: true})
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

//   return (
//        <div>
//         <Header/>
//         <div className='text-2xl font-bold'>Verify Email</div>
//         <div>we have sent the OTP to your email address: {userEmail}</div>
//         <div className='text-red-500'>{formSubmissionError && formSubmissionError}</div>
//         <div>
//             <form action="" onSubmit={handleSubmit(onSubmit)}>
//                 <div>
//                     <input type="number" placeholder='enter the OTP' 
//                         {...register("otp", {
//                             required: "OTP is required",
//                         })}/>
//                 </div>
//                 <div>{errors.otp && errors.otp.message}</div>
//                 <div>
//                     <button type='submit' className={`${formSubmissionLoading ? "cursor-not-allowed":"cursor-pointer"}`} disabled={formSubmissionLoading}>
//                         {formSubmissionLoading ? "Signing up..." : "Sign up"}
//                     </button>
//                 </div>
//             </form>
//         </div>
//         <div></div>
//         <div>
//             {timeLeft > 0 && (
//                 <p>
//                     Resend OTP in{" "}
//                     <span>
//                         00:{String(timeLeft).padStart(2, "0")}
//                     </span>
//                 </p>
//             )}

//             <button
//                 type="button"
//                 onClick={handleResendOtp}
//                 disabled={timeLeft > 0 || isResending}
//                 className={` ${
//                     timeLeft > 0 || isResending
//                         ? "cursor-not-allowed text-gray-500"
//                         : "text-blue-600 hover:underline"
//                 }`}
//             >
//                 {isResending ? "Resending..." : "Resend OTP"}
//             </button>
//         </div>
//        </div> 
//   )
return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
        <Header />

        <main className="mx-auto max-w-md px-4 py-12 sm:py-20">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h1 className="text-2xl font-bold tracking-tight">Verify your email</h1>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                    We sent a one-time code to your email:{" "}
                    <span className="break-all font-semibold text-slate-900 whitespace-nowrap">{userEmail}</span>
                </p>

                {formSubmissionError && (
                    <div role="alert" className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                        {formSubmissionError}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6">
                    <label htmlFor="otp" className="block text-sm font-medium">
                        Verification code
                    </label>
                    <input
                        id="otp"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        placeholder="Enter the OTP"
                        aria-invalid={!!errors.otp}
                        className={`mt-2 w-full rounded-lg border px-4 py-2 text-center text-sm font-semibold tabular-nums tracking-[0.4em] outline-none placeholder:text-xs placeholder:font-normal placeholder:tracking-normal placeholder:text-grau-400 focus:ring-4 ${
                            errors.otp
                                ? "border-red-500 focus:ring-red-100"
                                : "border-gray-300 focus:border-black focus:ring-gray-100"
                        }`}
                        {...register("otp", {
                            required: "OTP is required",
                            pattern: { value: /^\d+$/, message: "Use digits only" },
                        })}
                    />
                    {errors.otp && (
                        <p className="mt-2 text-sm text-red-600">{errors.otp.message}</p>
                    )}

                    <button
                        type="submit"
                        disabled={formSubmissionLoading}
                        className="mt-5 w-full cursor-pointer rounded-lg bg-metallic-black py-3 font-semibold text-white transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {formSubmissionLoading ? "Verifying..." : "Verify email"}
                    </button>
                </form>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 text-sm">
                    <p className="text-slate-500">
                        {timeLeft > 0 ? (
                            <>
                                Resend available in{" "}
                                <span className="font-semibold tabular-nums text-slate-900">
                                    {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
                                    {String(timeLeft % 60).padStart(2, "0")}
                                </span>
                            </>
                        ) : (
                            "Didn't get the code?"
                        )}
                    </p>
                    <button
                        type="button"
                        onClick={handleResendOtp}
                        disabled={timeLeft > 0 || isResending}
                        className="cursor-pointer font-semibold text-blue-600 hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
                    >
                        {isResending ? "Resending..." : "Resend OTP"}
                    </button>
                </div>
            </div>
        </main>
    </div>
)
}
