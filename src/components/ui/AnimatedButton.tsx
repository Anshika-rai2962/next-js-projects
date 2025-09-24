"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import React from "react";
import clsx from "clsx";
 

type CommonProps = {
	variant?: "primary" | "secondary";
	className?: string;
	children?: React.ReactNode;
};

type ButtonProps = HTMLMotionProps<"button"> & CommonProps & {
	href?: undefined;
};

type AnchorProps = HTMLMotionProps<"a"> & CommonProps & {
	href: string;
};

type AnimatedButtonProps = ButtonProps | AnchorProps;

export function AnimatedButton(props: AnimatedButtonProps) {
	const { variant = "primary", className, children } = props as CommonProps;
	const classes = clsx(
		"animated-border-btn inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50",
		variant === "primary"
			? "bg-black text-white ring-1 ring-white/20 hover:bg-black/90 focus-visible:ring-black"
			: "bg-white text-black ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:ring-gray-400",
		className
	);

	if ("href" in props && props.href) {
		const { href, ...rest } = props as AnchorProps;
		return (
			<motion.a href={href} className={classes} whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.98 }} {...(rest as any)}>
				<span className="ab-line" aria-hidden />
				{children}
			</motion.a>
		);
	}

	const buttonProps = props as ButtonProps;
	return (
		<motion.button whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.98 }} className={classes} {...buttonProps}>
			<span className="ab-line" aria-hidden />
			{children}
		</motion.button>
	);
}


