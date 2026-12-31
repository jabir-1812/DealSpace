import Header from "../../components/Header";
import { BlackButton } from "../../components/Button/Button";
export default function UserHome() {
    
    return (
        <div>
            <Header />
            <div className='md:mx-auto md:w-2/3 animate-pulse'>
                <div className="text-center font-bold text-4xl my-5">Welcome to DealSpace</div>
                <div className='text-2xl rounded my-5 bg-gray-200 text-black/50 font-bold h-screen flex items-center justify-center'>....</div>
                <div className='text-2xl rounded my-5 bg-gray-200 text-black/50 font-bold h-screen flex items-center justify-center'>....</div>
                <div className='flex justify-center'>
                    <BlackButton>see all deals</BlackButton>
                </div>
            </div>
        </div>
    );
}
