import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db";
import * as schema from "../db/schema";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: schema.user,
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
    },
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false, // Set to true in production
    sendVerificationEmail: async ({ user, url }: any) => {
      // In development, just log the URL
      console.log(`Verification URL for ${user.email}: ${url}`);

      // In production, use nodemailer or resend
      // await sendEmail({
      //   to: user.email,
      //   subject: "Verify your email",
      //   html: `Click here to verify: ${url}`
      // });
    }
  },
  socialProviders: {
    // github: {
    //   clientId: process.env.GITHUB_CLIENT_ID || "",
    //   clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
    //   enabled: false, // Enable when you have credentials
    // },
    // google: {
    //   clientId: process.env.GOOGLE_CLIENT_ID || "",
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    //   enabled: false, // Enable when you have credentials
    // },
  },
  secret: process.env.BETTER_AUTH_SECRET!,
  baseURL: process.env.BETTER_AUTH_URL!,
});