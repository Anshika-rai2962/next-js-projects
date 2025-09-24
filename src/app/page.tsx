"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
// import { FeatureCard } from "@/components/FeatureCard";

export default function Home() {
  return (
    <div className="py-0">
      <section className="full-bleed">
        <div className="relative bg-black py-16 text-center md:py-24">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
          {/* Nav removed; global fixed Navbar handles navigation */}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            className="white-glow-bg mx-auto max-w-5xl bg-clip-text text-5xl font-extrabold tracking-tight text-white md:text-8xl"
            >
            Master the Art of Music
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-6 max-w-3xl text-balance text-lg text-white/70"
            >
            Dive into our comprehensive music courses and transform your musical journey today. Whether you are a beginner or looking to refine your skills, join us to unlock your true potential.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 flex items-center justify-center gap-4"
          >
            <AnimatedButton href="/courses">Explore Courses</AnimatedButton>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Featured Courses */}
      <section id="get-started" className="full-bleed mt-20 px-4 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-center text-sm tracking-wider text-teal-300">FEATURED COURSES</p>
          <h2 className="text-center text-4xl font-bold md:text-6xl">Learn With the Best</h2>
        </div>
        <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Understanding Music Theory",
            "The Art of Songwriting",
            "Mastering Your Instrument",
            "Production Essentials",
            "Live Performance Techniques",
            "Digital Music Marketing",
          ].map((title) => (
            <div key={title} className="glow-card glow-animated p-6">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-white/70">Brief overview of the course content and outcomes.</p>
              <div className="mt-6"><AnimatedButton href="/courses">Learn more</AnimatedButton></div>
            </div>
          ))}
        </div>
        <div className="h-6" />
      </section>

      {/* Section 3: Testimonials */}
      <section className="full-bleed mt-20 px-4 md:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#0f172a] p-10 grid-bg">
          <h2 className="text-center text-3xl font-bold md:text-5xl">Hear Our Harmony: Voices of Success</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="glow-card p-6">
              <p className="text-white/80">The community and support here are unmatched. I have grown as a performer.</p>
              <p className="mt-4 text-sm text-white/60">Samantha Lee · Piano Student</p>
            </div>
            <div className="glow-card p-6">
              <p className="text-white/80">This school gave me confidence to take my singing to the next level.</p>
              <p className="mt-4 text-sm text-white/60">Michael Chen · Vocal Student</p>
            </div>
            <div className="glow-card p-6">
              <p className="text-white/80">Matched me with a teacher who truly understands my goals.</p>
              <p className="mt-4 text-sm text-white/60">Emily Taylor · Violin Student</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Meet Our Instructors (avatars) */}
      <section className="full-bleed mt-20 px-4 md:px-8 text-center">
        <div className="mx-auto max-w-7xl">
          <div className="wave-wrap">
            <div className="wave" />
            <div className="wave wave2" />
          </div>
          <h2 className="text-4xl font-bold md:text-6xl">Meet Our Instructors</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">Discover the talented professionals who will guide your musical journey</p>
          <div className="mt-8 flex justify-center gap-4">
          {[
            { src: "/assest/person1.jpg", alt: "Instructor 1" },
            { src: "/assest/person2.jpeg", alt: "Instructor 2" },
            { src: "/assest/person3.jpeg", alt: "Instructor 3" },
            { src: "/assest/person4.jpeg", alt: "Instructor 4" },
            { src: "/assest/person5.jpeg", alt: "Instructor 5" },
          ].map((p) => (
            <span key={p.src} className="inline-flex h-16 w-16 items-center justify-center overflow-hidden rounded-full ring-2 ring-white/40">
              <Image src={p.src} alt={p.alt} width={64} height={64} className="h-full w-full object-cover" />
            </span>
          ))}
          </div>
        </div>
      </section>

      {/* Section 5: Featured Webinars grid */}
      <section className="full-bleed mt-20 px-4 md:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#0f172a] p-10">
          <p className="mb-3 text-center text-sm tracking-wider text-emerald-400">FEATURED WEBINARS</p>
          <h2 className="text-center text-3xl font-bold md:text-5xl">Enhance Your Musical Journey</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {['Understanding Music Theory','The Art of Songwriting','Mastering Your Instrument','Production Essentials','Live Performance Techniques','Digital Music Marketing'].map((t)=> (
              <div key={t} className="glow-card glow-animated p-6">
                <h3 className="text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-white/70">Brief overview of the session topic and outcomes.</p>
                <div className="mt-6"><AnimatedButton href="/courses">Learn more</AnimatedButton></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: CTA banner */}
      <section className="full-bleed mt-20 px-4 md:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-black/60 p-12 text-center">
          <h3 className="text-3xl font-bold md:text-4xl">Ready to Start Your Journey?</h3>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">Join thousands of students learning with industry-leading instructors.</p>
          <div className="mt-6 flex justify-center"><AnimatedButton href="/courses">View All Courses</AnimatedButton></div>
        </div>
      </section>

      {/* Footer (as per image) */}
      <footer className="full-bleed mt-24 border-t border-white/10 bg-black px-6 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <h4 className="text-lg font-semibold">About Us</h4>
            <p className="mt-3 text-white/70">Music School is a premier institution dedicated to teaching the art and science of music.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-white/80">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/courses">Courses</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Follow Us</h4>
            <ul className="mt-3 space-y-2 text-white/80">
              <li>Facebook</li>
              <li>Twitter</li>
              <li>Instagram</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <ul className="mt-3 space-y-2 text-white/80">
              <li>New Delhi, India</li>
              <li>Email: info@musicschool.com</li>
              <li>Phone: (123) 456-7890</li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-7xl text-center text-sm text-white/60">© 2024 Music School. All rights reserved.</p>
      </footer>
    </div>
  );
}
