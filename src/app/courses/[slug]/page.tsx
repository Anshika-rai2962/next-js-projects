import Image from "next/image";
import { notFound } from "next/navigation";
import { courses } from "../data";

type Props = { params: { slug: string } };

export default function CourseDetail({ params }: Props) {
  const course = courses.find((c) => c.slug === params.slug);
  if (!course) return notFound();

  return (
    <div className="full-bleed px-4 pb-20 pt-10 md:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-extrabold md:text-6xl">{course.title}</h1>
        <p className="mt-3 text-white/70">{course.desc}</p>

        <div className="mt-8 overflow-hidden rounded-2xl">
          <div className="relative aspect-[16/9] w-full">
            <Image src={course.img} alt={course.title} fill className="object-cover" />
          </div>
        </div>

        <article className="prose prose-invert mt-8 max-w-none">
          <p>{course.content}</p>
          <ul>
            <li>Duration: 6 weeks</li>
            <li>Level: Beginner to Intermediate</li>
            <li>Includes: Assignments, Feedback, Community</li>
          </ul>
        </article>

        <div className="mt-8">
          <a href="/courses" className="animated-border-btn inline-flex rounded-full px-7 py-3 ring-1 ring-white/20">Back to courses</a>
        </div>
      </div>
    </div>
  );
}


