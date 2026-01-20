import { ChangeEvent, useState } from "react";

export function useLoginForm(){  
   const [ username, setUsername] = useState("");
    const [ password, setPassword] = useState("");
    // Hanlder function
    const handleUsernameChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
        //e - event, target - input element, value - current input value
    }
    const handleSubmit = () => {
        const data = {
            username, password
        } // further logic like API call
        alert(`Username: ${username}, Password: ${password}`);
    }
    return{
        username, password, //states/variable
        setUsername, setPassword, //state update functions
        handleUsernameChange, handleSubmit //handler functions
    };
    //return only what is needed outside the hook
}