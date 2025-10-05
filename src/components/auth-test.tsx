import { useState } from "react";
import { authClient } from "@/lib/auth/client";

export default function AuthTest() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data, error } = await authClient.signUp.email(
        {
          email, // user email address
          password, // user password -> min 8 characters by default
          name, // user display name
        },
        {
          onRequest: (ctx) => {
            console.log(ctx.body);
          },
          onSuccess: (ctx) => {
            //redirect to the dashboard or sign in page
            console.log(ctx.response);
          },
          onError: (ctx) => {
            // display the error message
            console.log(ctx.response);
          },
        }
      );
      alert("Sign up successful! Check your email for verification.");
    } catch (error) {
      console.error(error);
      alert("Sign up failed");
    }
  };

  return (
    <form onSubmit={handleSignUp} className="space-y-4 max-w-md">
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-4 py-2 border rounded"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-2 border rounded"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-2 border rounded"
      />
      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-600 text-white rounded"
      >
        Sign Up
      </button>
    </form>
  );
}
