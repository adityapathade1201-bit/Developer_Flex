import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "../../components/category-page";
import { projects } from "../../data/projects";
import { workCategories } from "../../data/portfolio";

export function generateStaticParams() {
  return workCategories.map((category) => ({ category: category.id }));
}

export async function generateMetadata({ params }: PageProps<"/work/[category]">): Promise<Metadata> {
  const { category } = await params;
  const door = workCategories.find((item) => item.id === category);

  return {
    title: door ? `${door.name} — Aditya Pathade` : "Selected Work — Aditya Pathade",
  };
}

export default async function WorkCategoryPage({ params }: PageProps<"/work/[category]">) {
  const { category } = await params;
  const door = workCategories.find((item) => item.id === category);

  if (!door) notFound();

  return <CategoryPage door={door} categoryProjects={projects.filter((project) => project.categories.includes(door.id))} />;
}
