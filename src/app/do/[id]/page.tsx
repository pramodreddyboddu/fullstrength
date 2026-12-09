import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GoalPageView } from "@/components/GoalPageView";
import { jobs } from "@/data/tools";

export function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const job = jobs.find((item) => item.id === id);
  return { title: job ? job.want : "Guide" };
}

export default async function GoalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!jobs.some((item) => item.id === id)) notFound();
  return <GoalPageView id={id} />;
}
