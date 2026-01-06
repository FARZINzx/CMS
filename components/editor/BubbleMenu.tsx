"use client";

import { BubbleMenu as TiptapBubbleMenu } from "@tiptap/react/menus";
import type { Editor } from "@tiptap/react";
import { Bold, Italic, Strikethrough, Link as LinkIcon } from "lucide-react";

interface BubbleMenuProps {
  editor: Editor;
}

export function BubbleMenu({ editor }: BubbleMenuProps) {
  const setLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter URL", previousUrl || "https://");

    if (url === null) return; // cancelled
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    // Add https:// if no protocol is provided
    const finalUrl =
      url.startsWith("http://") || url.startsWith("https://")
        ? url
        : `https://${url}`;

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: finalUrl })
      .run();
  };

  return (
    <TiptapBubbleMenu
      editor={editor}
      options={{
        placement: "top",
      }}
      className="bubble-menu"
    >
      <div className="flex items-center gap-1 bg-black text-white rounded-lg shadow-lg p-1">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded hover:bg-gray-800 transition-colors ${
            editor.isActive("bold") ? "bg-gray-800" : ""
          }`}
          aria-label="Bold"
        >
          <Bold size={18} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded hover:bg-gray-800 transition-colors ${
            editor.isActive("italic") ? "bg-gray-800" : ""
          }`}
          aria-label="Italic"
        >
          <Italic size={18} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`p-2 rounded hover:bg-gray-800 transition-colors ${
            editor.isActive("strike") ? "bg-gray-800" : ""
          }`}
          aria-label="Strikethrough"
        >
          <Strikethrough size={18} />
        </button>

        <div className="w-px h-6 bg-gray-600 mx-1" />

        <button
          type="button"
          onClick={setLink}
          className={`p-2 rounded hover:bg-gray-800 transition-colors ${
            editor.isActive("link") ? "bg-gray-800" : ""
          }`}
          aria-label="Link"
        >
          <LinkIcon size={18} />
        </button>
      </div>
    </TiptapBubbleMenu>
  );
}
