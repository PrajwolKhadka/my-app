"use server";

import {redirect} from "next/navigation";

export async function handleRouteChange(){
    await new Promise( (resolve) => setTimeout (resolve, 100));
    if(true){
        redirect("/example/react-hook-form-zod");
    }
}