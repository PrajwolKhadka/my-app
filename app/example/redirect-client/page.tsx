"use client";
import { useRouter } from "next/navigation";

export default function Page(){
    const router = useRouter();
    const handleRouteChange = ()=> {
        if(true){
            router.push("/example/react-hook-form-zod");
        }
    }
    return(
        <div>
            <button onClick={handleRouteChange} className="bg-purple-500 p-2 text-white rounded">
                Go to react hook form zod page jaaaaaaaaaaaaa
            </button>
        </div>
    )
}