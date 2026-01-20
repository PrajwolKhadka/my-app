import z from "zod";

export const loginSchema = z.object({
    email: z.email({message: "Milena K Milena"}).min(5, "Thoraii vayo😝"),
    password : z.string().min(8, "Password Pugena😵‍💫")
});

export type LoginType = z.infer<typeof loginSchema>;