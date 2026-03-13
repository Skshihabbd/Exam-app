/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { FormInput } from "@/components/shared/registrations/FormInput";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGift } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Swal from "sweetalert2";

const LoginPage = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const e_list: Record<string, string> = {};
    if (!formData.email) e_list.email = "Email is required";
    if (!formData.password) e_list.password = "Password is required";

    if (Object.keys(e_list).length > 0) {
      setErrors(e_list);
      return;
    }

    try {
      Swal.fire({
        title: "Logging in...",
        didOpen: () => Swal.showLoading(),
        confirmButtonColor: "#dc2626",
      });

      const res = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (res?.error) {
        throw new Error(res.error);
      }

      Swal.fire({
        icon: "success",
        title: "Welcome Back! 👋",
        confirmButtonColor: "#000000",
      });

      // saved path এ redirect
      router.push(callbackUrl);
      router.refresh();
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.message,
        confirmButtonColor: "#dc2626",
      });
    }
  };

  const handleGoogleLogin = () => {
    // Google login এর ক্ষেত্রেও saved path
    signIn("google", { callbackUrl });
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-2xl shadow-gray-200 border border-gray-100">
        {/* Header Section */}
        <header className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-black rounded-xl flex items-center justify-center mb-4 text-white shadow-lg shadow-gray-400">
            <Link href={"/"}>
              <FaGift size={30} className="text-red-500" />
            </Link>
          </div>
          <h1 className="text-3xl font-black text-black uppercase tracking-tight">
            Welcome Back
          </h1>
          <p className="text-gray-500 mt-2">Log in to your account ✨</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5">
          <FormInput
            label="Email Address"
            icon={<FaEnvelope className="text-gray-400" />}
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            error={errors.email}
          />

          <div className="relative">
            <FormInput
              label="Password"
              icon={<FaLock className="text-gray-400" />}
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              error={errors.password}
              suffix={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-red-600 transition-colors"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              }
            />
            <div className="text-right mt-1">
              <button
                type="button"
                className="text-xs text-red-600 font-medium hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-red-600 text-white font-bold text-lg shadow-lg hover:bg-red-700 hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            SIGN IN
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-400 uppercase tracking-widest text-xs font-semibold">
              or continue with
            </span>
          </div>
        </div>

        {/* Social Login Section */}
        <button
          onClick={handleGoogleLogin}
          className="w-full py-3 px-4 border-2 border-black rounded-xl flex items-center justify-center gap-3 text-black font-bold hover:bg-black hover:text-white transition-all active:scale-95 cursor-pointer"
        >
          <FcGoogle size={24} />
          <span>GOOGLE</span>
        </button>

        <p className="text-center text-sm text-gray-500 mt-8">
          Don&apos;t have an account?{" "}
          <Link
            className="text-red-600 font-bold hover:underline"
            href="/registration"
          >
            CREATE ACCOUNT
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
