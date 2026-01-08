"use client";

interface PreviewRendererProps {
  title: string;
  content: string;
  published: boolean;
}

export function PreviewRenderer({
  title,
  content,
  published,
}: PreviewRendererProps) {
  return (
    <div className="space-y-4">
      {/* Status Badge */}
      <div>
        <span
          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
            published
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {published ? "Published" : "Draft"}
        </span>
      </div>

      {/* Title */}
      <div>
        {title ? (
          <h1 className="text-2xl font-bold text-gray-900 leading-tight">
            {title}
          </h1>
        ) : (
          <p className="text-2xl font-bold text-gray-300 italic">
            Untitled Post
          </p>
        )}
      </div>

      {/* Divider */}
      <hr className="border-gray-200" />

      {/* Content Preview */}
      <div className="min-h-[300px] max-h-[500px] overflow-y-auto">
        {content ? (
          <div
            className="prose prose-sm max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        ) : (
          <p className="text-gray-400 italic">No content yet...</p>
        )}
      </div>
    </div>
  );
}
