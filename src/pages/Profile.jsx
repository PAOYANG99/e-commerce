import React, { useState, useEffect }  from 'react'


function Profile() {
    const [user, setUser] = useState({
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        password: "",
    });

    // ✅ โหลดข้อมูลจาก localStorage
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user")) || {};
        setUser(storedUser);
    }, []);

    // ✅ ฟังก์ชันอัปเดตค่า input
    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser((prev) => ({ ...prev, [name]: value }));
    };

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");


    // ✅ ฟังก์ชันบันทึกข้อมูล
    const handleSave = (e) => {
        e.preventDefault();

        if (newPassword && newPassword !== confirmPassword) {
        alert("❌ Passwords do not match!");
        return;
        }

        const updatedUser = {
        ...user,
        password: newPassword || user.password,
    };

        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);
        alert("✅ Profile updated successfully!");
  };
  return (
    <section className="container mx-auto py-10 px-4">
      <div className="flex flex-col md:flex-row gap-10">
        {/* ---------- Sidebar ---------- */}
        <aside className="w-full md:w-1/4 text-sm">
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Manage My Account</h3>
              <ul className="space-y-1">
                <li className="text-red-500 font-medium cursor-pointer">
                  My Profile
                </li>
                <li className="text-gray-600 cursor-pointer hover:text-red-500">
                  Address Book
                </li>
                <li className="text-gray-600 cursor-pointer hover:text-red-500">
                  My Payment Options
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">My Orders</h3>
              <ul className="space-y-1">
                <li className="text-gray-600 cursor-pointer hover:text-red-500">
                  My Returns
                </li>
                <li className="text-gray-600 cursor-pointer hover:text-red-500">
                  My Cancellations
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">My Wishlist</h3>
            </div>
          </div>
        </aside>

        {/* ---------- Profile Form ---------- */}
        <div className="flex-1 bg-white rounded-md shadow p-6">
          <h2 className="text-lg font-semibold text-red-500 mb-6">
            Edit Your Profile
          </h2>

          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={user.firstName}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={user.lastName}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Address</label>
                <input
                  type="text"
                  name="address"
                  value={user.address}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black"
                />
              </div>
            </div>

            {/* Password Section */}
            <div className="space-y-3 pt-4 border-t mt-4">
              <h3 className="font-semibold">Password Changes</h3>
              <input
                type="password"
                placeholder="Current Password"
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black"
              />
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black"
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-black"
              />
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <button
                type="button"
                className="text-gray-500 hover:text-gray-700"
                onClick={() => window.history.back()}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Profile
