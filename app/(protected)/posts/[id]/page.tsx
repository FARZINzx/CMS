import { verifySession } from "@/lib/session";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { ArrowLeft, Edit, Calendar, Clock } from "lucide-react";

interface PostPageProps {
  params: Promise<{ id: string }>;
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export default async function PostPage({ params }: PostPageProps) {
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
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Link
          href="/posts"
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Posts</span>
        </Link>
        <Link
          href={`/posts/${post.id}/edit`}
          className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
        >
          <Edit size={18} />
          Edit Post
        </Link>
      </div>

      {/* Post Content */}
      <article className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Post Header */}
        <div className="p-8 border-b border-gray-100">
          {/* Status Badge */}
          <div className="mb-4">
            <span
              className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                post.published
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {post.published ? "Published" : "Draft"}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span>Created {formatDate(post.createdAt)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>Last updated {formatDate(post.updatedAt)} at {formatTime(post.updatedAt)}</span>
            </div>
          </div>

          {/* Slug */}
          <div className="mt-4">
            <span className="text-xs text-gray-400 font-mono">
              /{post.slug}
            </span>
          </div>
        </div>

        {/* Post Content */}
        <div className="p-8">
          <div
            className="prose prose-lg max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>
    </div>
  );
}
