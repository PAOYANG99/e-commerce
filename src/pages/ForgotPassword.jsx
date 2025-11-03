import React, { useState } from 'react'

function ForgotPassword() {
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Reset password for:", email);
        // ตรงนี้สามารถส่ง API เช่น /api/forgot-password ได้
    };
  return (
    <div className="flex items-center justify-center py-20 bg-gray-50">
      <div className="flex bg-white rounded-lg shadow-lg overflow-hidden max-w-5xl w-full">
        {/* ===== Left Side (Image) ===== */}
        <div className="w-1/2 bg-gray-100 flex items-center justify-center">
          <img
            src="/signup-login.png"
            alt="Forgot Password Illustration"
            className="object-contain max-h-[450px]"
          />
        </div>

        {/* ===== Right Side (Form) ===== */}
        <div className="w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold mb-1 text-gray-800">
            Forgot Password
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Enter your email or phone number and we’ll send you a link to reset your password.
          </p>

          {/* ===== Form ===== */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="text"
                name="email"
                placeholder="Email or Phone Number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-gray-300 py-2 focus:border-red-500 outline-none text-sm"
                required
              />
            </div>

            {/* ===== Reset Button ===== */}
            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-sm text-sm font-medium transition"
            >
              Send Reset Link
            </button>
          </form>

          {/* ===== Back to Login ===== */}
          <p className="text-sm text-gray-600 mt-6 text-center">
            Remember your password?{" "}
            <a
              href="/login"
              className="text-black font-medium hover:underline"
            >
              Log In
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
