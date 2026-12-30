import { ALL_PROBLEMS } from "@/data/problems";
import PracticeWorkspaceClient from "./PracticeWorkspaceClient";

export function generateStaticParams() {
  return ALL_PROBLEMS.map((p) => ({ slug: p.slug }));
}

export default function PracticeWorkspacePage() {
  return <PracticeWorkspaceClient />;
}
