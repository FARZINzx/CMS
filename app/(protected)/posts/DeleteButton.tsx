"use client";

import { Trash2 } from "lucide-react";
import { deletePost } from "@/actions/post-actions";
import { useTransition } from "react";

export function DeleteButton({ postId }: { postId: string }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (confirm("Are you sure you want to delete this post?")) {
      startTransition(async () => {
        await deletePost(postId);
      });
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      aria-label="Delete post"
    >
      <Trash2 size={18} />
    </button>
  );
}
