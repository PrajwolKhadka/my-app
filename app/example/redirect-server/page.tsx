"use client";
import { useTransition } from "react";
import { handleRouteChange } from "./actions/logic";

export default function Page() {
    const [isPending, startTransition] = useTransition();
    const onClick = () => {
        startTransition(async () => {
            await handleRouteChange();
        });
    }
    return (
        <div>
            <button onClick={onClick} disabled = {isPending} className="bg-blue-50 p-2 text-white rounded disabled:opacity-50">
                Go to react hook form zod page
            </button>
            {
                isPending && <p>Loading....</p>
            }
        </div>
    );
}