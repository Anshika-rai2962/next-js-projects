"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Navbar() {
	return (
		<header className="fixed inset-x-0 top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur">
			<div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
				<Link href="/" className="text-lg font-bold tracking-tight text-white">
					MusicNext
				</Link>
				<nav className="flex items-center gap-8 text-sm text-white/80">
					<Link href="/" className="hover:text-white">Home</Link>
					<Link href="/courses" className="hover:text-white">Our Courses</Link>
					<Link href="/contact" className="hover:text-white">Contact Us</Link>
				</nav>
			</div>
		</header>
	);
}


