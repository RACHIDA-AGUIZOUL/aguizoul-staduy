import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Palette, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full">
      <section className="bg-white rounded-lg shadow p-10">
        <div className="md:flex md:items-center md:gap-8">
          <div className="md:flex-1 text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
              Aguizoul Fashion
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-700">
              Fundamentals of Fashion Design & Model Drawing
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Master the art of fashion illustration and design fundamentals with Rachida Aguizoul's 
              comprehensive guide. Learn professional techniques for sketching fashion figures, 
              understanding proportions, and developing your unique design aesthetic.
            </p>
            <div className="flex gap-4">
              <Link
                to="/contact"
                className="inline-block"
                style={{
                  backgroundColor: "var(--brand-2)",
                  color: "white",
                  padding: "10px 18px",
                  borderRadius: 8,
                }}
              >
                Get the Book
              </Link>
              <Link
                to="/about"
                className="text-gray-700 border border-gray-200 px-5 py-3 rounded-md hover:bg-gray-50"
              >
                Learn More
              </Link>
            </div>
          </div>

          <aside className="md:w-96 mt-8 md:mt-0">
            <div className="bg-gray-50 p-5 rounded-md text-center">
              <img 
                src="public/images/01.png.png" 
                alt="Aguizoul Fashion Book Cover" 
                className="w-full max-w-64 mx-auto rounded-lg shadow-lg mb-4"
              />
              <h3 className="font-semibold mb-3 flex items-center gap-2 justify-center">
                <BookOpen style={{ color: "var(--brand-1)" }} /> 2025 Edition
              </h3>
              <p className="text-sm text-gray-600">
                The complete guide to fashion design fundamentals and professional model drawing techniques.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-lg shadow">
          <div className="flex items-center gap-2 mb-3">
            <Palette style={{ color: "var(--brand-1)" }} />
            <h3 className="font-semibold">Design Fundamentals</h3>
          </div>
          <p className="text-sm text-gray-600">
            Master color theory, composition, and fabric understanding essential for fashion design.
          </p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow">
          <div className="flex items-center gap-2 mb-3">
            <Users style={{ color: "var(--brand-2)" }} />
            <h3 className="font-semibold">Figure Drawing</h3>
          </div>
          <p className="text-sm text-gray-600">
            Learn professional techniques for sketching fashion figures with proper proportions and poses.
          </p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen style={{ color: "var(--accent-2)" }} />
            <h3 className="font-semibold">Professional Methods</h3>
          </div>
          <p className="text-sm text-gray-600">
            Industry-standard illustration techniques used by top fashion designers worldwide.
          </p>
        </div>
      </section>
    </div>
  );
}
