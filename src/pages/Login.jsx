import React,{ useState} from 'react'

function Login() {
    const [formData, setFormData] = useState({
        emailOrPhone: "",
        password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

    const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login data:", formData);
    // สามารถเชื่อมต่อ backend API ตรงนี้ได้
    

      const fakeUser = {
      name: "Yad Dev",
      email: formData.emailOrPhone,
      avatar: "/images/avatar.png"
    };
    
    // เก็บข้อมูล user ลง localStorage
    localStorage.setItem("user", JSON.stringify(fakeUser));

     // redirect ไปหน้า Home
    window.location.href = "/";
  };
  
  return (
    <div className="flex items-center justify-center py-20 bg-gray-50">
      <div className="flex bg-white rounded-lg shadow-lg overflow-hidden max-w-5xl w-full">
        {/* ===== Left Side (Image) ===== */}
        <div className="w-1/2 bg-gray-100 flex items-center justify-center">
          <img
            src="/signup-login.png"
            alt="Login Illustration"
            className="object-contain max-h-[450px]"
          />
        </div>

        {/* ===== Right Side (Form) ===== */}
        <div className="w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold mb-1 text-gray-800">
            Log in to Exclusive
          </h2>
          <p className="text-gray-500 text-sm mb-6">Enter your details below</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email / Phone */}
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

            {/* Password */}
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

            {/* Buttons */}
            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="bg-red-500 hover:bg-red-600 text-white py-2 px-8 rounded-sm text-sm font-medium transition"
              >
                Log In
              </button>

              <a
                href="/forgot-password"
                className="text-red-500 text-sm hover:underline"
              >
                Forget Password?
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
