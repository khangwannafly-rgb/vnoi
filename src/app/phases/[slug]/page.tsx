import { PHASES } from "@/data/phases-and-stages";
import CourseDetailClient from "./CourseDetailClient";

export function generateStaticParams() {
  return PHASES.map((p) => ({ slug: p.slug }));
}

export default function CourseDetailPage() {
  return <CourseDetailClient />;
}
