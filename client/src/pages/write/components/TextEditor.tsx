import type { Editor } from "@tiptap/react";
import { useEditor, EditorContent } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import StarterKit from "@tiptap/starter-kit";
import { List } from "lucide-react";
import { usePostContext } from "..";

export function TextEditor({
  defaultValues,
}: {
  defaultValues?: {
    content: string;
    title: string;
    subtitle: string;
    coverImage: string;
  };
}) {
  const { setEditor, setPost, post } = usePostContext()!;
  const editor = useEditor({
    autofocus: true,
    extensions: [StarterKit],
    content: defaultValues?.content,
    onCreate: (p) => setEditor(p.editor),
    onBlur: (p) => setPost({ ...post, content: p.editor.getHTML() }),
  });

  return (
    <div className="w-full max-w-prose mt-4 grid grid-span-full grid-flow-row gap-6 border-l p-4 ">
      <div className="bg-foreground-200">
        <MenuBar editor={editor} />
      </div>
      <HeadingSection
        initialValues={
          defaultValues && {
            subtitle: defaultValues.subtitle,
            title: defaultValues.title,
          }
        }
      />
      <EditorContent
        editor={editor}
        className="font-display text-foreground p-3 *:focus:outline-none"
        onChange={(e) => console.log(e.currentTarget)}
        placeholder="Write here..."
      />
      <BubbleMenu editor={editor}>
        <MenuBar editor={editor} />
      </BubbleMenu>
    </div>
  );
}

function HeadingSection({
  initialValues,
}: {
  initialValues?: {
    title: string;
    subtitle: string;
  };
}) {
  const { post, setPost } = usePostContext()!;
  return (
    <div className="p-3 py-2 grid gap-2">
      <input
        className="text-3xl font-semibold font-display text-foreground focus:outline-none"
        placeholder="Title"
        value={initialValues?.title || post.title}
        onChange={(e) => setPost({ ...post, title: e.target.value })}
      />

      <textarea
        className="font-mono text-foreground-200 resize-none focus:outline-none col-span-full"
        placeholder="Add a subtitle..."
        rows={1}
        value={initialValues?.subtitle || post.subtitle}
        onChange={(e) => setPost({ ...post, subtitle: e.target.value })}
      />
    </div>
  );
}

function MenuBar({ editor }: { editor: Editor }) {
  function MenuButton({
    children,
    ...props
  }: { children: React.ReactNode } & React.HTMLAttributes<HTMLButtonElement>) {
    return (
      <button
        {...props}
        className="px-4 py-1 bg-background rounded-md border-foreground-200 border"
      >
        {children}
      </button>
    );
  }
  return (
    <div className="flex flex-wrap p-1 rounded-xl gap-4 ">
      <MenuButton
        title="Heading 1"
        onClick={() => editor.chain().toggleHeading({ level: 1 }).run()}
      >
        <span className="font-bold">H1</span>
      </MenuButton>

      <MenuButton
        title="Heading 1"
        onClick={() => editor.chain().toggleHeading({ level: 2 }).run()}
      >
        <span className="font-bold">H2</span>
      </MenuButton>

      <MenuButton
        title="Heading 1"
        onClick={() => editor.chain().setParagraph().run()}
      >
        <span className="font-bold">P</span>
      </MenuButton>

      <MenuButton
        title="toggle bold"
        onClick={() => editor.chain().toggleBold().run()}
      >
        <span className="font-bold">Bold</span>
      </MenuButton>

      <MenuButton
        title="toggle underline"
        onClick={() => editor.chain().toggleUnderline().run()}
      >
        <span className="underline">underline</span>
      </MenuButton>
      <MenuButton onClick={() => editor.chain().toggleItalic().run()}>
        <span className="italic">italic</span>
      </MenuButton>
      <MenuButton onClick={() => editor.chain().toggleStrike().run()}>
        <span className=" line-through">strike</span>
      </MenuButton>
      <MenuButton onClick={() => editor.chain().toggleBulletList().run()}>
        <List />
        <span className="sr-only">Bullet list</span>
      </MenuButton>
    </div>
  );
}
