'use server'

import { addAsset } from "@/services/portfolio";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const formSchema = z.object({
    ticker: z.string().min(1).toUpperCase(),
    quantity: z.coerce.number().positive(),
    price: z.coerce.number().nonnegative(),
    type: z.enum(["STOCK", "CRYPTO", "CEDEAR"]),
})

export async function createAsset(prevState: any, formData: FormData) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
        return { message: "Unauthorized" };
    }

    // @ts-ignore
    const userId = session.user.id;

    const data = {
        ticker: formData.get("ticker") as string,
        quantity: formData.get("quantity"),
        price: formData.get("price"),
        type: formData.get("type"),
    };

    const validated = formSchema.safeParse(data);

    if (!validated.success) {
        return { message: "Invalid data", errors: validated.error.flatten() };
    }

    try {
        await addAsset(userId, {
            ticker: validated.data.ticker,
            quantity: validated.data.quantity,
            price: validated.data.price,
            // @ts-ignore
            type: validated.data.type,
        });
        revalidatePath("/dashboard");
        return { message: "Success" };
    } catch (e) {
        console.error(e);
        return { message: "Error adding asset" };
    }
}
