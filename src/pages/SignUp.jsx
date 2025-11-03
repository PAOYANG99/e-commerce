import React,{ useState} from 'react'
import { FcGoogle } from "react-icons/fc";

function SignUp() {

    const [formData, setFormData] = useState({
    name: "",
    emailOrPhone: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", formData);
    // สามารถเชื่อมต่อ API backend ได้ตรงนี้
  };


  return (
    <div className="flex items-center justify-center py-20 bg-gray-50">
      <div className="flex bg-white gap-5 rounded-lg shadow-lg overflow-hidden max-w-5xl w-full">
        {/* ===== Left Side (Image) ===== */}
        <div className="w-1/2 bg-gray-100 flex items-center justify-center">
          <img
            src="/signup-login.png"
            alt="Sign Up Illustration"
            className="object-contain max-h-[450px]"
          />
        </div>

        {/* ===== Right Side (Form) ===== */}
        <div className="w-1/2 p-5 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold mb-1 text-gray-800">
            Create an account
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Enter your details below
          </p>

          {/* ===== Form ===== */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 focus:border-red-500 outline-none text-sm"
                required
              />
            </div>

            <div>
              <input
                type="text"
                name="emailOrPhone"
                placeholder="Email or Phone Number"
                value={formData.emailOrPhone}
                onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 focus:border-red-500 outline-none text-sm"
                required
              />
            </div>

            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 focus:border-red-500 outline-none text-sm"
                required
              />
            </div>

            {/* ===== Create Account Button ===== */}
            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-sm text-sm font-medium transition"
            >
              Create Account
            </button>

            {/* ===== Google Sign Up Button ===== */}
            <button
              type="button"
              className="w-full border border-gray-300 py-2 rounded-sm text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-100 transition"
            >
              <FcGoogle size={20} />
              Sign up with Google
            </button>
          </form>

          {/* ===== Login Link ===== */}
          <p className="text-sm text-gray-600 mt-6 text-center">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-black font-medium hover:underline"
            >
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignUp
