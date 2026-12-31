import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import { WhiteButton, ButtonBorderBottom, LightRedButton} from "./Button/Button";
import { useAppDispatch } from "../store/hooks";
import { logoutUser } from "../store/slices/authSlice";
import toast from "react-hot-toast";

export default function Header() {
    const location = useLocation();
    // console.log("location url: ", location)

    const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
    const userData = useAppSelector((state)=> state.auth.userData);

    const [isProfileModalOpen, setIsProfileModalOpen]=useState(false);

    // const [logoutError, setLogoutError]= useState("")
    const dispatch = useAppDispatch();
    async function handleLogout(){
        try {
            // setLogoutError("");
            console.log("handle logout is running....")
            const result = await dispatch(logoutUser()).unwrap();
            console.log("logout response from thunk:", result);
            toast.success("Logged out successfully")
        } catch (error) {
            const errorMessage = typeof error === "string"
                ? error
                : "Error occured"
            toast.error(errorMessage)
        }
    }

    return (
        <div>
            <div className="bg-metallic-black px-1 lg:px-10 py-3 text-white flex justify-between items-center shadow-lg">
                <Link to='/'><h1 className="md:text-2xl font-bold">DealSpace</h1></Link>
                <div className="flex gap-2 justify-between items-center">
                    {!isAuthPage && 
                        <>
                            <WhiteButton>See all deals</WhiteButton>
                            {!userData && <>
                                <Link to='/user/login'>
                                    <ButtonBorderBottom>sign in</ButtonBorderBottom>
                                </Link>
                                <Link to='/user/register'>
                                    <ButtonBorderBottom>sign up</ButtonBorderBottom>
                                </Link>
                            </>}
                             {userData && <>
                                <Link to=''>
                                    <ButtonBorderBottom>Notifications</ButtonBorderBottom>
                                </Link>
                                {/* <Link> */}
                                    <div 
                                        onClick={()=>setIsProfileModalOpen(!isProfileModalOpen)}
                                        className="relative">
                                        <ButtonBorderBottom>Profile</ButtonBorderBottom>
                                    
                                        {isProfileModalOpen && (
                                            <div className="fixed inset-0 z-100"
                                                onClick={()=>setIsProfileModalOpen(!isProfileModalOpen)}
                                                >
                                                <div className="absolute right-0 top-13 bg-white text-black p-2 rounded flex flex-col gap-1 shadow-md"
                                                        onClick={(e)=>{e.stopPropagation()}}>
                                                    <div className="hover:bg-black/10 rounded py-1.5 px-2">{userData.email}</div>
                                                    <div onClick={handleLogout}>
                                                        <LightRedButton className="w-full">Logout</LightRedButton>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                {/* </Link> */}
                            </>}
                        </>
                    }
                </div>
            </div>
        </div>
    );
}
