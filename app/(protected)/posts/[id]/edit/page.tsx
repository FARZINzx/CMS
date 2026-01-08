import { verifySession } from "@/lib/session";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { EditPostForm } from "./EditPostForm";

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params;
  const session = await verifySession();

  // Security check
  if (!session || !session.userId) {
    redirect("/login");
  }

  // Fetch the post
  const post = await prisma.post.findUnique({
    where: { id },
  });

  // Post not found
  if (!post) {
    notFound();
  }

  // Authorization check: user must be the author
  if (post.authorId !== session.userId) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <EditPostForm post={post} />
    </div>
  );
}
