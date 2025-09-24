"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-[#0a0f1c] text-white px-6 py-24">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10 bg-cover bg-center" />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-5xl font-extrabold tracking-tight md:text-7xl"
        >
          Contact Us
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-center text-lg text-gray-300"
        >
          We are here to help with any questions about our courses, programs, or
          events. Reach out and let us know how we can assist you in your musical journey.
        </motion.p>

        {/* Contact Form */}
        <form className="mt-10 space-y-6">
          <div>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your email address"
              className="w-full rounded-md bg-black/70 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Your message"
              className="w-full rounded-md bg-black/70 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-md bg-gradient-to-r from-green-500 to-teal-500 px-6 py-3 font-semibold text-black hover:from-green-400 hover:to-teal-400"
          >
            Send Message
          </motion.button>
        </form>
      </div>
    </div>
  );
}
