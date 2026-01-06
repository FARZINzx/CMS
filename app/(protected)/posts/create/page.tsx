// app/(protected)/posts/create/page.tsx
"use client";

import { useState } from "react";
import RichTextEditor from "@/components/editor/RichTextEditor";
import { createPost } from "@/actions/post-actions"; // We will create this next

export default function CreatePostPage() {
  const [content, setContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // We wrap the Server Action to include the rich text content
  async function handleSubmit(formData: FormData) {
    setIsSaving(true);

    // Append the rich text HTML to the form data manually
    formData.append("content", content);

    // Call the server action
    await createPost(formData);

    setIsSaving(false);
  }

  return (
    <div className="max-w-4xl mx-auto text-black">
      <h1 className="text-3xl font-bold mb-6">Create New Post</h1>

      <form action={handleSubmit} className="space-y-6">
        {/* Title Input */}
        <div>
          <label className="block text-sm font-medium mb-1">Post Title</label>
          <input
            name="title"
            type="text"
            required
            placeholder="Enter a catchy title..."
            className="w-full p-3 border rounded-lg text-lg"
          />
        </div>

        {/* Slug Input (Optional, can auto-generate) */}
        <div>
          <label className="block text-sm font-medium mb-1">Slug (URL)</label>
          <input
            name="slug"
            type="text"
            required
            placeholder="my-first-post"
            className="w-full p-2 border rounded text-gray-600 font-mono text-sm"
          />
        </div>

        {/* Rich Text Editor */}
        <div>
          <label className="block text-sm font-medium mb-1">Content</label>
          <RichTextEditor content={content} onChange={setContent} />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          {isSaving ? "Saving..." : "Publish Post"}
        </button>
      </form>
    </div>
  );
}
