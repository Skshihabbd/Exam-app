/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { FormInput } from "@/components/shared/registrations/FormInput";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGift } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc"; // Google icon
import Swal from "sweetalert2";

const LoginPage = () => {
  const router = useRouter();
  const axiosPublic = useAxiosPublic();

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

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     // Simple Validation
//     const e_list: Record<string, string> = {};
//     if (!formData.email) e_list.email = "Email is required";
//     if (!formData.password) e_list.password = "Password is required";

//     if (Object.keys(e_list).length > 0) {
//       setErrors(e_list);
//       return;
//     }

//     try {
//       Swal.fire({
//         title: "Logging in...",
//         didOpen: () => Swal.showLoading(),
//       });

//       const res = await axiosPublic.post("/login", formData);
      
//       Swal.fire({
//         icon: "success",
//         title: "Welcome Back! 👋",
//         text: "Login successful!",
//         timer: 1500,
//         showConfirmButton: false,
//       });

//       router.push("/");
//     } catch (error: any) {
//       Swal.fire({
//         icon: "error",
//         title: "Login Failed",
//         text: error.response?.data?.message || "Invalid credentials",
//         confirmButtonColor: "#ec4899",
//       });
//     }
//   };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  // ... validation check ...
   // Simple Validation
    const e_list: Record<string, string> = {};
    if (!formData.email) e_list.email = "Email is required";
    if (!formData.password) e_list.password = "Password is required";

    if (Object.keys(e_list).length > 0) {
      setErrors(e_list);
      return;
    }

  try {
    Swal.fire({ title: "Logging in...", didOpen: () => Swal.showLoading() });

    // NextAuth signIn ব্যবহার করে
    const res = await signIn("credentials", {
      email: formData.email,
      password: formData.password,
      redirect: false, // আমরা কাস্টমলি রিডাইরেক্ট করব
    });

    if (res?.error) {
      throw new Error(res.error);
    }

    Swal.fire({ icon: "success", title: "Welcome Back! 👋" });
    router.push("/");
    router.refresh(); // সেশন আপডেট করার জন্য
  } catch (error: any) {
    Swal.fire({ icon: "error", title: "Login Failed", text: error.message });
  }
};

const handleGoogleLogin = () => {
  signIn("google", { callbackUrl: "/" }); // মাত্র ১ লাইনে গুগল লগইন!
};

  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl shadow-pink-200/50">
        
        {/* Header Section */}
        <header className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-600 rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg shadow-pink-200">
            <Link href={'/'}><FaGift size={30} /></Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 mt-2">Log in to your gifting account ✨</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5">
          <FormInput
            label="Email Address"
            icon={<FaEnvelope />}
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            error={errors.email}
          />

          <div className="relative">
            <FormInput
              label="Password"
              icon={<FaLock />}
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              error={errors.password}
              suffix={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-pink-500 transition-colors"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              }
            />
            <div className="text-right mt-1">
                <button type="button" className="text-xs text-pink-500 hover:underline">Forgot Password?</button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r cursor-pointer from-pink-500 to-pink-600 text-white font-bold text-lg shadow-lg shadow-pink-200 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-400 italic">or continue with</span>
          </div>
        </div>

        {/* Social Login Section */}
        <button
          onClick={handleGoogleLogin}
          className="w-full py-3 px-4 border-2 border-gray-100 rounded-xl flex items-center justify-center gap-3 text-gray-600 font-semibold hover:bg-gray-50 hover:border-pink-100 transition-all active:scale-95"
        >
          <FcGoogle size={24} />
          <span className="cursor-pointer">Google</span>
        </button>

        <p className="text-center text-sm text-gray-500 mt-8">
          Don&apos;t have an account?{" "}
          

          <Link className="text-pink-500 font-semibold hover:underline" href="/registration">Create Account</Link>
        </p>
      </div>
    </main>
  );
};

export default LoginPage;