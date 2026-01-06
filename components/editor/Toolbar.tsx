"use client";

import { type Editor } from "@tiptap/react";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code,
  Code2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Link as LinkIcon,
  Image as ImageIcon,
  Undo,
  Redo,
} from "lucide-react";
import { useRef } from "react";

type Props = {
  editor: Editor | null;
};

export function Toolbar({ editor }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!editor) return null;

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
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        aria-label="Upload image"
      />
      <div className="border-b bg-white border-gray-200 p-3 flex flex-wrap items-center gap-1 sticky top-0 z-20 shadow-sm">
        {/* Text Formatting */}
        <div className="flex items-center gap-1">
          <Toggle
            pressed={editor.isActive("bold")}
            onPressedChange={() => editor.chain().focus().toggleBold().run()}
            aria-label="Bold"
          >
            <Bold size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive("italic")}
            onPressedChange={() => editor.chain().focus().toggleItalic().run()}
            aria-label="Italic"
          >
            <Italic size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive("underline")}
            onPressedChange={() =>
              editor.chain().focus().toggleUnderline().run()
            }
            aria-label="Underline"
          >
            <UnderlineIcon size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive("strike")}
            onPressedChange={() => editor.chain().focus().toggleStrike().run()}
            aria-label="Strikethrough"
          >
            <Strikethrough size={18} />
          </Toggle>
        </div>

        <Divider />

        {/* Headings */}
        <div className="flex items-center gap-1">
          <Toggle
            pressed={editor.isActive("heading", { level: 1 })}
            onPressedChange={() =>
              editor.chain().focus().toggleHeading({ level: 1 }).run()
            }
            aria-label="Heading 1"
          >
            <Heading1 size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive("heading", { level: 2 })}
            onPressedChange={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
            aria-label="Heading 2"
          >
            <Heading2 size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive("heading", { level: 3 })}
            onPressedChange={() =>
              editor.chain().focus().toggleHeading({ level: 3 }).run()
            }
            aria-label="Heading 3"
          >
            <Heading3 size={18} />
          </Toggle>
        </div>

        <Divider />

        {/* Lists & Blockquote */}
        <div className="flex items-center gap-1">
          <Toggle
            pressed={editor.isActive("bulletList")}
            onPressedChange={() => {
              editor.chain().focus().toggleBulletList().run();
            }}
            aria-label="Bullet List"
          >
            <List size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive("orderedList")}
            onPressedChange={() => {
              editor.chain().focus().toggleOrderedList().run();
            }}
            aria-label="Ordered List"
          >
            <ListOrdered size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive("blockquote")}
            onPressedChange={() => {
              editor.chain().focus().toggleBlockquote().run();
            }}
            aria-label="Blockquote"
          >
            <Quote size={18} />
          </Toggle>
        </div>

        <Divider />

        {/* Code */}
        <div className="flex items-center gap-1">
          <Toggle
            pressed={editor.isActive("code")}
            onPressedChange={() => {
              editor.chain().focus().toggleCode().run();
            }}
            aria-label="Inline Code"
          >
            <Code size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive("codeBlock")}
            onPressedChange={() => {
              editor.chain().focus().toggleCodeBlock().run();
            }}
            aria-label="Code Block"
          >
            <Code2 size={18} />
          </Toggle>
        </div>

        <Divider />

        {/* Text Alignment */}
        <div className="flex items-center gap-1">
          <Toggle
            pressed={
              editor.isActive({ textAlign: "left" }) ||
              (!editor.isActive({ textAlign: "center" }) &&
                !editor.isActive({ textAlign: "right" }) &&
                !editor.isActive({ textAlign: "justify" }))
            }
            onPressedChange={() => {
              editor.chain().focus().setTextAlign("left").run();
            }}
            aria-label="Align Left"
          >
            <AlignLeft size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive({ textAlign: "center" })}
            onPressedChange={() => {
              editor.chain().focus().setTextAlign("center").run();
            }}
            aria-label="Align Center"
          >
            <AlignCenter size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive({ textAlign: "right" })}
            onPressedChange={() => {
              editor.chain().focus().setTextAlign("right").run();
            }}
            aria-label="Align Right"
          >
            <AlignRight size={18} />
          </Toggle>

          <Toggle
            pressed={editor.isActive({ textAlign: "justify" })}
            onPressedChange={() => {
              editor.chain().focus().setTextAlign("justify").run();
            }}
            aria-label="Justify"
          >
            <AlignJustify size={18} />
          </Toggle>
        </div>

        <Divider />

        {/* Media & Links */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={setLink}
            className={`p-2 rounded hover:bg-gray-100 transition-colors ${
              editor.isActive("link") ? "bg-gray-100" : ""
            }`}
            aria-label="Link"
          >
            <LinkIcon size={18} />
          </button>

          <button
            type="button"
            onClick={handleImageClick}
            className="p-2 rounded hover:bg-gray-100 transition-colors"
            aria-label="Image"
          >
            <ImageIcon size={18} />
          </button>
        </div>

        <Divider />

        {/* History */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            className="p-2 rounded hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Undo"
          >
            <Undo size={18} />
          </button>

          <button
            type="button"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            className="p-2 rounded hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Redo"
          >
            <Redo size={18} />
          </button>
        </div>
      </div>
    </>
  );
}

// Divider Component
function Divider() {
  return <div className="w-px h-6 bg-gray-300 mx-1" />;
}

// Toggle Button Component
function Toggle({
  pressed,
  onPressedChange,
  children,
  "aria-label": ariaLabel,
}: {
  pressed: boolean;
  onPressedChange: () => void;
  children: React.ReactNode;
  "aria-label": string;
}) {
  return (
    <button
      type="button"
      onClick={onPressedChange}
      className={`p-2 rounded hover:bg-gray-100 transition-colors ${
        pressed ? "bg-gray-200 text-gray-900" : "text-gray-700"
      }`}
      aria-label={ariaLabel}
      aria-pressed={pressed}
    >
      {children}
    </button>
  );
}
