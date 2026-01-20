"use client"; //client component
//user interaction/events and states
import {useState} from "react";

export default function Page() {
    const [count, setCount] = useState(1);
    //count - state  variable - actual value
    //setCount - function - to update the value
    //States : any value that can change over time
    //change in value re-renders the component
    const increment = () => {
        setCount(count + 1);
    }

    return (
        //re-render when count changes
        <div className="mx-auto max-w-md p-4 border  rounded justify-items-center-safe ">
           <div> 
             Count: {count}
           </div>
           <button onClick={increment}> ➕ </button>
           <button onClick={()=> setCount(count-1)}> ➖ </button>
           <button onClick={()=> setCount(1)}> 🔄️ </button>
        </div>
    );
}