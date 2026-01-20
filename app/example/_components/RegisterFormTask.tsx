import Link from "next/link"
import { useRegistrationForm } from "../register-input-form/hooks/use-register-form";

export default function RegisterForm(){
    const {username, password, email, confirmPassword, handleSubmit, handleConfirmPasswordChange, handleEmailChange, handlePasswordChange, handleUsernameChange} = useRegistrationForm();
    return(
        <form onSubmit={handleSubmit} className="mx-auto max-w-md p-4 border rounded"> 
            <div className="m-2">
                <label className="text-white">Username</label>
                <input type="text" className="w-full border p-2 border rounded" value={username} onChange={handleUsernameChange}/>
            </div>
            <div className="m-2">
                <label className="text-white">Email</label>
                <input type="text" className="w-full border p-2 border rounded" value={email} onChange={handleEmailChange}/>
            </div>
            <div className="m-2">
                <label className="text-white">Password</label>
                <input type="password" className="w-full border p-2 border rounded" value={password} onChange={handlePasswordChange}/>
            </div>
            <div className="m-2">
                <label className="text-white">Confirm Password</label>
                <input type="password" className="w-full border p-2 border rounded" value={confirmPassword} onChange={handleConfirmPasswordChange}/>
            </div>
            <button type="submit" className="m-2 w-full bg-blue-500 text-white p-2 rounded">
                Register
            </button>
            <div className="m-2 text-center">
                Already have an account?
                <Link href = "/example/login" className="text-blue-500 underline">
                Login
                </Link>
            </div>
        </form>
    );
}