import React,{useState} from 'react'
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Contact() {

    const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.message) {
      alert("❌ Please fill out all required fields.");
      return;
    }

    // สามารถส่ง form ไป backend จริงได้ที่นี่
    alert("✅ Message sent successfully!");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section className="container mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <p className="text-gray-500 text-sm mb-8">
        Home / <span className="text-black font-medium">Contact</span>
      </p>

      <div className="grid md:grid-cols-2 grid-cols-1 gap-10">
        {/* ---------- Contact Info ---------- */}
        <div className="space-y-6">
          <div className="border rounded-md p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-4 mb-3">
              <div className="bg-red-100 p-3 rounded-full text-red-500">
                <FaPhoneAlt size={20} />
              </div>
              <h3 className="font-semibold text-lg">Call To Us</h3>
            </div>
            <p className="text-gray-600 text-sm mb-2">
              We are available 24/7, 7 days a week.
            </p>
            <p className="text-gray-800 font-medium">Phone: +8801611112222</p>
          </div>

          <div className="border rounded-md p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-4 mb-3">
              <div className="bg-red-100 p-3 rounded-full text-red-500">
                <FaEnvelope size={20} />
              </div>
              <h3 className="font-semibold text-lg">Write To Us</h3>
            </div>
            <p className="text-gray-600 text-sm mb-3">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="text-gray-800 text-sm">
              Emails: <span className="text-red-500">customer@exclusive.com</span>
            </p>
            <p className="text-gray-800 text-sm">
              Emails: <span className="text-red-500">support@exclusive.com</span>
            </p>
          </div>
        </div>

        {/* ---------- Contact Form ---------- */}
        <form
          onSubmit={handleSubmit}
          className="border rounded-md p-6 shadow-sm hover:shadow-md transition space-y-4"
        >
          <div className="grid md:grid-cols-3 grid-cols-1 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name *"
              value={form.name}
              onChange={handleChange}
              className="border border-gray-300 px-3 py-2 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-red-400"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email *"
              value={form.email}
              onChange={handleChange}
              className="border border-gray-300 px-3 py-2 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-red-400"
              required
            />
            <input
              type="text"
              name="phone"
              placeholder="Your Phone *"
              value={form.phone}
              onChange={handleChange}
              className="border border-gray-300 px-3 py-2 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-red-400"
              required
            />
          </div>

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            className="border border-gray-300 px-3 py-2 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-red-400 resize-none"
            required
          />

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition-all duration-200"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
