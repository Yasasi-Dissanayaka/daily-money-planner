"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import BrandLogo from "@/components/BrandLogo";

export default function Home() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      router.push("/dashboard");
    } catch (error: unknown) {
      const code =
        typeof error === "object" && error !== null && "code" in error
          ? String((error as { code?: unknown }).code)
          : "unknown";

      if (
        code === "auth/invalid-credential" ||
        code === "auth/user-not-found" ||
        code === "auth/wrong-password"
      ) {
        setMessage("Invalid email or password.");
      } else if (code === "auth/email-already-in-use") {
        setMessage("This email is already registered. Try signing in.");
      } else if (code === "auth/weak-password") {
        setMessage("Password should be at least 6 characters.");
      } else {
        setMessage(`Firebase Error: ${code}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden flex items-center justify-center bg-[#f5f3ff] p-5">
      <div className="w-full max-w-5xl min-w-0 bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr]">
        {/* Left Side */}
        <div className="min-w-0 bg-gradient-to-br from-[#312e81] via-[#6d28d9] to-[#9333ea] text-white p-8 md:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-16">
              <BrandLogo size={72} className="rounded-full shadow-lg" />
              <h1 className="text-2xl font-bold">MoneyMate</h1>
            </div>

            <h2 className="text-4xl font-bold leading-tight mb-5">
              Take control of your money.
            </h2>

            <p className="text-purple-100 text-lg leading-relaxed">
              Plan smarter, track your expenses, and build a better financial future.
            </p>
          </div>

          <div className="mt-16 bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <p className="text-lg font-medium">
              &quot;A budget is telling your money where to go.&quot;
            </p>
            <p className="text-purple-200 text-sm mt-3">
              Your journey to financial freedom starts here.
            </p>
          </div>
        </div>

        {/* Right Side - Auth Form */}
        <div className="min-w-0 p-8 md:p-12 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {isSignUp ? "Create Account" : "Welcome Back!"}
            </h2>
            <p className="text-gray-500 mt-2">
              {isSignUp
                ? "Sign up to start managing your money."
                : "Please sign in to your account."}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 pr-16 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-purple-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            {!isSignUp && (
              <div className="flex items-center justify-between mb-7">
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input type="checkbox" className="accent-purple-600" />
                  Remember me
                </label>

                <a href="#" className="text-sm font-semibold text-purple-700 hover:text-purple-900">
                  Forgot password?
                </a>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-700 hover:bg-purple-800 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg shadow-purple-200 mt-2"
            >
              {loading
                ? isSignUp
                  ? "Creating Account..."
                  : "Signing In..."
                : isSignUp
                ? "Sign Up"
                : "Sign In"}
            </button>

            {message && (
              <p className="text-sm text-center text-purple-700 mt-4">
                {message}
              </p>
            )}
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setMessage("");
              }}
              className="text-purple-700 font-semibold hover:underline"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}
