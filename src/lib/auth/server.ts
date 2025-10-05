import { auth } from "./index";
import type { APIContext } from "astro";

export async function getSession(context: APIContext) {
    const session = await auth.api.getSession({
        headers: context.request.headers,
    });

    return session;
}

export async function requireAuth(context: APIContext) {
    const session = await getSession(context);

    if (!session) {
        return context.redirect("/login");
    }

    return session;
}