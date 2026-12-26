import { notFound } from "next/navigation";
import { fetchPosts } from "@/lib/microcms";
import CmsEditor from "./CmsEditor";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [post] = await fetchPosts(id);
  if (!post) notFound();
  return <CmsEditor id={id} title={post.title} content={post.content} />;
}
