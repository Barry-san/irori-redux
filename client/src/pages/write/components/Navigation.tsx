// import { Link } from "react-router-dom";
// import { ArrowLeftSquare } from "lucide-react";
// // import { usePostContext } from "..";

export function Navigation() {
  // //   function publishPost() {
  // //     const postContent = editor?.getHTML() || "";
  // //     console.log(postContent);
  // //     setPost(() => ({ ...post, content: postContent }));
  // //     console.log(post);
  // //   }
  return (
    <header className="sticky top-0 px-6 flex justify-between border-b border-foreground">
      {/* <Link to={"/feed"} className="flex items-center gap-4">
        <ArrowLeftSquare />
        <span className="font-bold text-sm font-noto">Irori</span>
      </Link> */}

      <nav className="flex items-center gap-2 flex-wrap">
        <button className="px-3 py-2 rounded-md hover:shadow-sm">
          Save as draft
        </button>
        <button className="px-3 py-2 rounded-md hover:shadow-sm">
          Publish
        </button>
      </nav>
    </header>
  );
}
