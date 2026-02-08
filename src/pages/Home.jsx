import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

const Home = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-start pt-33 px-6">
      <motion.h2
        className="text-2xl md:text-6xl lg:text-7xl font-extrabold mb-4 text-center tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        TanStack Query Opgaver
      </motion.h2>

      <motion.h1
        className="text-2xl md:text-4xl lg:text-5xl font-bold mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}>
      
      TanStack Query Practice
      </motion.h1>

      <motion.div
        className="flex gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}>
  
        <Link to="/viborghavservice">
          <button className="border border-black px-6 py-3 rounded-xl text-lg font-medium transition-all duration-200 hover:bg-gray-100">
          viborg-hav-service
          </button>
        </Link>

        <Link to="/tanstack">
          <button className="border border-black px-6 py-3 rounded-xl text-lg font-medium transition-all duration-200 hover:bg-gray-100">
            Post
          </button>
        </Link>
        <Link to="/music">
          <button className="border border-black px-6 py-3 rounded-xl text-lg font-medium transition-all duration-200 hover:bg-gray-100">
            Music
          </button>
        </Link>
        <Link to="/viborghavReviews">
          <button className="border border-black px-6 py-3 rounded-xl text-lg font-medium transition-all duration-200 hover:bg-gray-100">
            Viborghav_Reviews
          </button>
        </Link>

      </motion.div>
    </section>
  );
};

export default Home;
