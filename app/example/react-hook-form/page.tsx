"use client";
import {useForm} from "react-hook-form";

export default function Page() {
    const {
        register,
        handleSubmit,
        formState : {errors, isSubmitting},
    } = useForm(
        {
            values: {email: "", password: ""}
        }
    );
    const onSubmit = async (data: any)=> {
        alert (data.email)
    }

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-wd p-4 border rounded">
            <div className="m-2">
                <label> Email </label>
                <input {...register("email", { required: "Email🕵️"})} className="p-2 border"/>
                {
                    errors.email && 
                    <p className="text-red-400">{errors.email.message}</p>
                }
            </div>
            <button type="submit" className="bg-green-400 p-2 text-white rounded">
                Submit
            </button>
            </form>

        </div>
    );
}