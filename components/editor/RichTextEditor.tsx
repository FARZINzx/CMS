// components/editor/RichTextEditor.tsx
"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import { BubbleMenu } from "./BubbleMenu";
import { FloatingMenu } from "./FloatingMenu";
import { Toolbar } from "./Toolbar";
import { useState } from "react";

interface EditorProps {
  content: string;
  onChange: (html: string) => void;
}

export default function RichTextEditor({ content, onChange }: EditorProps) {
  const [isDragging, setIsDragging] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
        bulletList: {},
        orderedList: {},
        blockquote: {},
        code: {},
        codeBlock: {},
      }),
      Image.configure({
        inline: true,
        allowBase64: true,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-blue-600 underline cursor-pointer",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Underline,
      Placeholder.configure({
        placeholder: "Tell your story...",
      }),
    ],
    immediatelyRender: false,
    content: content,
    editable: true,
    editorProps: {
      attributes: {
        class:
          "max-w-none focus:outline-none min-h-[600px] px-8 py-12 mx-auto text-gray-900",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.types.includes("Files")) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Only set dragging to false if we're leaving the container itself
    if (e.currentTarget === e.target) {
      setIsDragging(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (!editor) return;

    const files = Array.from(e.dataTransfer.files);
    const imageFiles = files.filter((file) => file.type.startsWith("image/"));

    if (imageFiles.length > 0) {
      imageFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const src = event.target?.result as string;
          if (src) {
            editor.chain().focus().setImage({ src }).run();
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  if (!editor) {
    return null;
  }

  return (
    <div
      className={`w-full max-w-4xl mx-auto border rounded-lg transition-colors ${
        isDragging
          ? "border-blue-500 bg-blue-50 border-dashed"
          : "border-gray-200"
      }`}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {editor && (
        <>
          <Toolbar editor={editor} />
          <BubbleMenu editor={editor} />
          <FloatingMenu editor={editor} />
        </>
      )}
      <div className="bg-white rounded-lg relative">
        {isDragging && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-blue-50/80 rounded-lg pointer-events-none">
            <div className="text-center">
              <p className="text-blue-600 font-medium text-lg">
                Drop image here
              </p>
              <p className="text-blue-500 text-sm mt-1">Release to upload</p>
            </div>
          </div>
        )}
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
