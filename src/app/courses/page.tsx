import Image from "next/image";
import Link from "next/link";
import { courses } from "./data";

export default function CoursesPage() {
  return (
    <div className="full-bleed px-4 pb-16 pt-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-center text-5xl font-extrabold md:text-7xl">All Courses <span className="text-white/50">(10)</span></h1>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
          {courses.map((c) => (
            <article key={c.slug} className="glow-card group rounded-2xl p-6 transition-transform duration-300 ease-out hover:-translate-x-1 hover:translate-y-0">
              <h3 className="text-2xl font-bold tracking-tight">{c.title}</h3>
              <p className="mt-3 text-white/80">{c.desc}</p>
              <div className="mt-6 overflow-hidden rounded-2xl">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={c.img}
                    alt={c.title}
                    fill
                    className="transform object-cover transition duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="mt-6">
                <Link href={`/courses/${c.slug}`} className="animated-border-btn inline-flex rounded-full px-7 py-3 ring-1 ring-white/20">View more</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}


