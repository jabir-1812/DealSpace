import { useEffect, useRef } from "react";
import { useAppDispatch } from "../../store/hooks";
import { googleLogin } from "../../store/slices/authSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const GoogleLoginButton = () => {
    const dispatch=useAppDispatch();
    const navigate= useNavigate();
    const googleButtonRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!googleButtonRef.current) {
            return;
        }

        if (!window.google) {
            return;
        }

        window.google.accounts.id.initialize({
            client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
            callback: async (response: google.accounts.id.CredentialResponse) => {
                try {
                    const googleIdToken = response.credential;
                    console.log("google id token: ", googleIdToken);
                    const result = await dispatch(
                        googleLogin(googleIdToken)
                    ).unwrap();

                    // console.log("result from thunk:", result)
                    toast.success("Success");
                    // navigate("verify-email-otp", {replace: true})
                    
                } catch (error) {
                    // console.log(error)
                    // console.log("error response from thunk", error)
                    const errorMessage =
                        typeof error === "string"
                            ? error
                            : "Google Sign in/up error";

                    toast.error(errorMessage);
                }
            },
        });

        window.google.accounts.id.renderButton(
            googleButtonRef.current,
            {
                type: "standard",
                theme: "outline",
                size: "large",
                text: "continue_with",
                shape: "rectangular",
            }
        );
}, [dispatch]);

    return <div ref={googleButtonRef}></div>;
};

export default GoogleLoginButton;

