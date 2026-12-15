import React from "react";
import { useLocation, Link } from "react-router-dom";

import { WhiteButton, ButtonBorderBottom} from "./Button/Button";

export default function Header() {
    const location = useLocation();
    // console.log("location url: ", location)

    const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

    return (
        <div>
            <div className="bg-metallic-black px-1 py-3 text-white flex justify-between items-center">
                <Link to='/'><h1 className="md:text-2xl font-bold">DealSpace</h1></Link>
                <div className="flex gap-2 justify-between items-center">
                    {!isAuthPage &&
                        <>
                            <WhiteButton>See all deals</WhiteButton>
                            <Link to='/user/login'>
                                <ButtonBorderBottom>sign in</ButtonBorderBottom>
                            </Link>
                            <ButtonBorderBottom>sign up</ButtonBorderBottom>
                        </>
                    }
                </div>
            </div>
        </div>
    );
}
