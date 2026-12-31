interface ButtonProps {
    className?: string;
    children: React.ReactNode;
}

export function ButtonBorderBottom({ className, children }: ButtonProps) {
    return (
        <button className={`px-1 py-2 border-b-2 border-metallic-black hover:border-white text-xs md:text-base cursor-pointer ${className}`}>
            {children}
        </button>
    );
}

export function WhiteButton({className, children}: ButtonProps){
    return(
        <button className={`px-1 md:px-3 py-1 rounded text-xs md:text-sm bg-full-white hover:bg-light-gray text-black cursor-pointer ${className}`}>
            {children}
        </button>
    )
}

export function LightGrayButton({className, children}: ButtonProps){
    return(
        <button className={`px-1 py-1 text-xs md:text-base bg-light-gray hover:bg-full-white text-black cursor-pointer ${className}`}>
            {children}
        </button>
    )
}

export function GrayButton({className, children}: ButtonProps){
    return(
        <button className={`px-1 py-1 text-xs md:text-base bg-cute-gray hover:bg-light-gray text-black cursor-pointer ${className}`}>
            {children}
        </button>
    )
}

export function BlackButton({className, children}: ButtonProps){
    return(
        <button className={`px-1 py-1 rounded text-xs md:text-base bg-metallic-black hover:bg-gray-600 text-white cursor-pointer ${className}`}>
            {children}
        </button>
    )
}


export function LightRedButton({className, children}: ButtonProps){
    return(
        <button className={`px-2 py-1 text-red-400 text-xs md:text-base bg-red-50 border-1 rounded border-red-400 hover:bg-red-100 cursor-pointer ${className}`}>
            {children}
        </button>
    )
}