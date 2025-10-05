import { auth } from "@/lib/auth";
import type { APIRoute } from "astro";

export const POST: APIRoute = async (context) => {
    await auth.api.signOut({
        headers: context.request.headers,
    });

    return context.redirect("/login");
};