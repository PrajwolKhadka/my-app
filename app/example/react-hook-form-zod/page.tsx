"use client";
import {useForm} from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginType } from "./schema";
import image2 from "@/app/assets/images/image2.png";
import Image from "next/image";

export default function Page() {
    const {
        register,
        handleSubmit,
        formState : {errors, isSubmitting},
    } = useForm<LoginType>(
        {
            resolver: zodResolver(loginSchema),
            values: {email: "abc", password: "xyz"}
        }
    );
    const onSubmit = async (data: LoginType)=> {
        alert (data.email)
    }

    return (
        <div>
            <Image src={image2} alt="Image 2" height= {200} width={200}/>
            <Image src="/images/image1.png" alt = "Image 1" height= {200} width={200}/>
            <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-wd p-4 border rounded">
            <div className="m-2">
                <label> Email </label>
                <input {...register("email")} className="p-2 border"/>
                {
                    errors.email && 
                    <p className="text-red-400">{errors.email.message}</p>
                }
                <label> Password </label>
                <input {...register("password")} className="p-2 border"/>
                {
                    errors.password && 
                    <p className="text-red-400">{errors.password.message}</p>
                }
            </div>
            <button type="submit" className="bg-green-400 p-2 text-white rounded">
                Submit
            </button>
            </form>

        </div>
    );
}