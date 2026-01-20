"use client";

import { useState } from "react";

export default function Page(){
    return (
        <div>
            <ParentComponent/>
        </div>
    );
}

function ParentComponent(){
    const [num,setNum] = useState(0);
    const count = 1;
    const title = "ulululu";
    return(
        <div>
            <button onClick={()=> setNum(num+1)}>Increment: {num}</button>
            <ChildComponent count = {count} num = {num} title= {title}/>
        </div>
    );
}

function ChildComponent(
    {count,num, title} : {count : number, num: number, title:string}
){
    return(
        <div>
            Count: {count} {num}
            <GrandChildComponent title = {title}/>
        </div>

    );
}

interface Props{
    title : string;
}

function GrandChildComponent({title}: Props){
    return (
        <div>{title}</div>
    );
}