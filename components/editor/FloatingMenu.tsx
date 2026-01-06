"use client";

import { FloatingMenu as TiptapFloatingMenu } from "@tiptap/react/menus";
import type { Editor } from "@tiptap/react";
import { Heading1, Heading2, List, Image as ImageIcon } from "lucide-react";
import { useRef } from "react";

interface FloatingMenuProps {
  editor: Editor;
}

export function FloatingMenu({ editor }: FloatingMenuProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const src = e.target?.result as string;
        if (src) {
          editor.chain().focus().setImage({ src }).run();
        }
      };
      reader.readAsDataURL(file);
    }
    // Reset input so the same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        aria-label="Upload image"
      />
      <TiptapFloatingMenu
        editor={editor}
        options={{
          placement: "left-start",
          offset: 8,
        }}
        className="floating-menu"
      >
        <div className="flex flex-col gap-1 bg-white border border-gray-200 rounded-lg shadow-lg p-1">
          <button
            type="button"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 1 }).run()
            }
            className={`flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 transition-colors text-left ${
              editor.isActive("heading", { level: 1 }) ? "bg-gray-100" : ""
            }`}
            aria-label="Heading 1"
          >
            <Heading1 size={18} className="text-gray-700" />
            <span className="text-sm text-gray-700">Heading 1</span>
          </button>

          <button
            type="button"
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
            className={`flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 transition-colors text-left ${
              editor.isActive("heading", { level: 2 }) ? "bg-gray-100" : ""
            }`}
            aria-label="Heading 2"
          >
            <Heading2 size={18} className="text-gray-700" />
            <span className="text-sm text-gray-700">Heading 2</span>
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 transition-colors text-left ${
              editor.isActive("bulletList") ? "bg-gray-100" : ""
            }`}
            aria-label="Bullet List"
          >
            <List size={18} className="text-gray-700" />
            <span className="text-sm text-gray-700">Bullet List</span>
          </button>

          <div className="w-full h-px bg-gray-200 my-1" />

          <button
            type="button"
            onClick={handleImageClick}
            className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 transition-colors text-left"
            aria-label="Image"
          >
            <ImageIcon size={18} className="text-gray-700" />
            <span className="text-sm text-gray-700">Image</span>
          </button>
        </div>
      </TiptapFloatingMenu>
    </>
  );
}
