import { TOPICS } from "@/data/phases-and-stages";
import LessonDetailClient from "./LessonDetailClient";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export default function LessonDetailPage() {
  return <LessonDetailClient />;
}
