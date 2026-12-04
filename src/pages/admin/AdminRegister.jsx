
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { adminRegister } from "../../services/auth.service";

const AdminRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const { email, password, confirmPassword } = formData;

    if (!email.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await adminRegister({
        email: email.trim(),
        password,
      });

      setSuccess(response.message || "Admin registered successfully!");

      setTimeout(() => {
        navigate("/admin/login", { replace: true });
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#38362E] bg-[#151512] px-4 py-3.5 text-sm text-[#F5F0E6] placeholder:text-[#77746B] outline-none transition duration-300 focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/10";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#11110F] px-4 py-10">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#C5A15A]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#C5A15A]/[0.05] blur-[120px]" />

      <div className="relative z-10 w-full max-w-md">

        {/* Back to Website */}
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#A6A39A] transition hover:text-[#D6B875]"
        >
          <ArrowLeft size={16} />
          Back to Website
        </Link>

        {/* Brand */}
        <div className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C5A15A]/30 bg-[#C5A15A]/10 text-[#D6B875] shadow-lg shadow-[#C5A15A]/5">
            <ShieldCheck size={30} strokeWidth={1.6} />
          </div>

          <h1 className="text-3xl font-semibold tracking-wide text-[#F5F0E6]">
            Green Field
          </h1>

          <div className="mx-auto mt-3 h-px w-12 bg-[#C5A15A]" />

          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.25em] text-[#A6A39A]">
            Administration Portal
          </p>
        </div>

        {/* Register Card */}
        <div className="rounded-2xl border border-[#33312A] bg-[#1C1B17] p-7 shadow-2xl shadow-black/30 sm:p-9">

          <div className="mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A15A]">
              Secure Registration
            </p>

            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F0E6]">
              Create Account
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#A6A39A]">
              Register your administrator account to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#D8D3C8]">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@example.com"
                autoComplete="email"
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#D8D3C8]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  autoComplete="new-password"
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#77746B] transition hover:text-[#D6B875]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              <p className="mt-2 text-xs text-[#77746B]">
                Minimum 8 characters.
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#D8D3C8]">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  autoComplete="new-password"
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#77746B] transition hover:text-[#D6B875]"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
                {success}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-xl bg-[#C5A15A] px-5 py-3.5 text-sm font-semibold text-[#171510] shadow-lg shadow-[#C5A15A]/10 transition duration-300 hover:bg-[#D6B875] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Admin Account"}
            </button>

          </form>

          <div className="mt-7 border-t border-[#33312A] pt-6 text-center">
            <p className="text-sm text-[#A6A39A]">
              Already have an account?{" "}
              <Link
                to="/admin/login"
                className="font-semibold text-[#D6B875] transition hover:text-[#F0D99C]"
              >
                Sign in
              </Link>
            </p>
          </div>

        </div>

        <p className="mt-7 text-center text-xs tracking-wide text-[#77746B]">
          © {new Date().getFullYear()} Green Field. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default AdminRegister;
