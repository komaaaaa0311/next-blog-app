import PostEditor from "../PostEditor";
export default async function EditPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PostEditor key={id} id={id} />;
}
