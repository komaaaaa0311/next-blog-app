"use client";
import { useAuth } from "@/app/_hooks/useAuth";
import PostEditor from "../PostEditor";
export default function NewPost() {
  const { session } = useAuth();
  return session ? (
    <PostEditor key={session.user.id} userId={session.user.id} />
  ) : null;
}
