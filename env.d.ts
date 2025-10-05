/// <reference types="vite/client" />
/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
    readonly VITE_APP_TITLE: string;
    // Add other environment variables prefixed with VITE_ here for type safety
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

declare namespace App {
    // Note: 'import {} from ""' syntax does not work in .d.ts files.
    interface Locals {
        user: import("better-auth").User | null;
        session: import("better-auth").Session | null;
    }
}