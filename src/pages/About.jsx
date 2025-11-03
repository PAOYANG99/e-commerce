import React from 'react'
import { FaUsers, FaShoppingBag, FaChartLine, FaDollarSign, FaTruck, FaHeadset, FaUndoAlt } from "react-icons/fa";
import Services from '../components/services';

function About() {
  return (
    <section className="container mx-auto px-4 py-10">
      {/* ---------- Our Story ---------- */}
      <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            Launched in 2015, <strong>Exclusive</strong> is South Asia’s premier online shopping 
            marketplace with an active presence in multiple countries. Supported 
            by a wide range of tailored marketing, data, and service solutions, 
            Exclusive has 10.5 million sellers and serves over 3.5 million customers 
            across the region.
          </p>
          <p className="text-gray-600 mt-4">
            We have more than 1 million products to offer, giving a vast 
            selection for our valued customers. Our mission is to make online 
            shopping simple, reliable, and enjoyable for everyone.
          </p>
        </div>
        <div>
          <img
            src="/imgs/About/01-About.png"
            alt="Our Story"
            className="rounded-lg shadow-md"
          />
        </div>
      </div>

      {/* ---------- Stats Section ---------- */}
      <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-6 mb-16 text-center ">
        <div className="border rounded-md p-6 hover:shadow-lg transition hover:bg-red-500 hover:text-white">
          <FaUsers className="text-3xl  mx-auto mb-2 " />
          <h3 className="text-lg font-semibold">10.5k</h3>
          <p className=" text-sm">Sellers active on our site</p>
        </div>
        <div className="border rounded-md p-6 hover:shadow-lg transition hover:bg-red-500 hover:text-white">
          <FaShoppingBag className="text-3xl mx-auto mb-2 " />
          <h3 className="text-lg font-semibold">33k</h3>
          <p className="text-sm">Monthly Product Sales</p>
        </div>
        <div className="border rounded-md p-6 hover:shadow-lg transition hover:bg-red-500 hover:text-white">
          <FaChartLine className="text-3xl  mx-auto mb-2" />
          <h3 className="text-lg font-semibold">45.5k</h3>
          <p className=" text-sm">Customers active on our site</p>
        </div>
        <div className="border rounded-md p-6 hover:shadow-lg transition hover:bg-red-500 hover:text-white">
          <FaDollarSign className="text-3xl mx-auto mb-2" />
          <h3 className="text-lg font-semibold">25k</h3>
          <p className=" text-sm">Annual gross sales in our site</p>
        </div>
      </div>

      {/* ---------- Team Section ---------- */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-center mb-8">Meet Our Team</h2>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 text-center">
          {[
            {
              name: "Tom Cruise",
              role: "Founder & Chairman",
              img: "/imgs/About/02-About.png",
            },
            {
              name: "Emma Watson",
              role: "Managing Director",
              img: "/imgs/About/03-About.png",
            },
            {
              name: "Will Smith",
              role: "Product Designer",
              img: "/imgs/About/04-About.png",
            },
          ].map((person, index) => (
            <div key={index} className="bg-white rounded-lg shadow hover:shadow-lg transition p-4">
              <img
                src={person.img}
                alt={person.name}
                className="mx-auto h-64 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold">{person.name}</h3>
              <p className="text-gray-500 text-sm">{person.role}</p>
              <div className="flex justify-center gap-4 mt-3 text-gray-600">
                <i className="ri-twitter-fill hover:text-red-500 cursor-pointer"></i>
                <i className="ri-facebook-fill hover:text-red-500 cursor-pointer"></i>
                <i className="ri-linkedin-fill hover:text-red-500 cursor-pointer"></i>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Features Section ---------- */}
      <Services />
    </section>
  )
}

export default About
