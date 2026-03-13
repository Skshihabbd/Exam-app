/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { FormInput } from "@/components/shared/registrations/FormInput";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGift,
} from "react-icons/fa";
import Swal from "sweetalert2";

const RegistrationPage = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const axiosPublic = useAxiosPublic();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = useCallback(() => {
    const e: Record<string, string> = {};
    if (!formData.fullName) e.fullName = "Full name is required";
    if (!formData.email.includes("@")) e.email = "Please enter a valid email";
    if (formData.password.length < 6)
      e.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword)
      e.confirmPassword = "Passwords do not match";

    return e;
  }, [formData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!agree) {
      Swal.fire({
        icon: "warning",
        title: "Wait!",
        text: "You must agree to the Terms & Conditions",
        confirmButtonColor: "#dc2626",
      });
      return;
    }

    try {
      Swal.fire({
        title: "Creating account...",
        text: "Please wait a moment 🎁",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });

      const payload = {
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        type: "register"
      };

      await axiosPublic.post("/api/registration", payload);

      Swal.fire({
        icon: "success",
        title: "Account Created 🎉",
        text: "Welcome to our community!",
        confirmButtonColor: "#000000",
      });

      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      setAgree(false);
      router.push("/login");
    } catch (error: any) {
      console.log("registration error", error);
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error?.response?.data?.message || "Something went wrong.",
        confirmButtonColor: "#dc2626",
      });
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-2xl shadow-gray-200 border border-gray-100">
        
        {/* Header Section */}
        <header className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-black rounded-xl flex items-center justify-center mb-4 text-white shadow-lg shadow-gray-400">
            <Link href="/">
              <FaGift size={30} className="text-red-600" />
            </Link>
          </div>
          <h1 className="text-3xl font-black text-black uppercase tracking-tight">Create Account</h1>
          <p className="text-gray-500 mt-2">Join our premium community ✨</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5">
          <FormInput
            label="Full Name"
            icon={<FaUser className="text-gray-400" />}
            value={formData.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            error={errors.fullName}
          />

          <FormInput
            label="Email Address"
            icon={<FaEnvelope className="text-gray-400" />}
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            error={errors.email}
          />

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

          <FormInput
            label="Confirm Password"
            icon={<FaLock className="text-gray-400" />}
            type={showConfirmPassword ? "text" : "password"}
            value={formData.confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
            error={errors.confirmPassword}
            suffix={
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            }
          />

          {/* Terms and Conditions */}
          <div className="flex items-start gap-3 py-2">
            <input
              id="terms"
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500 cursor-pointer"
              checked={agree}
              onChange={() => setAgree(!agree)}
            />
            <label
              htmlFor="terms"
              className="text-sm text-gray-600 cursor-pointer select-none"
            >
              I agree to the{" "}
              <span className="text-red-600 font-bold hover:underline">
                Terms & Conditions
              </span>{" "}
              and Privacy Policy.
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!agree}
            className="w-full py-4 rounded-xl bg-red-600 text-white font-bold text-lg shadow-lg hover:bg-black hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:hover:bg-red-600 disabled:hover:scale-100 cursor-pointer"
          >
            CREATE ACCOUNT
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6 uppercase tracking-wider font-medium">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-red-600 font-black hover:underline"
          >
            Log in
          </a>
        </p>
      </div>
    </main>
  );
};

export default RegistrationPage;