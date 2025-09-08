import { TextEditor } from "./components/TextEditor";
import { createContext, useContext, useState } from "react";
import type { Editor } from "@tiptap/react";
import { useParams } from "react-router-dom";
import { useGetDraft } from "./hooks/useGetDraft";
import { SideBar } from "./components/Sidebar";
import { Spinner } from "@client/common/Loader";

type Post = {
  title: string;
  subtitle: string;
  coverImage: string;
  content: string;
};

const postContext = createContext<{
  post: Post;
  setPost: React.Dispatch<React.SetStateAction<Post>>;
  editor: Editor | null;
  setEditor: React.Dispatch<React.SetStateAction<Editor | null>>;
} | null>(null);

export default function CreatePage() {
  const { id: draftId } = useParams();

  const { data, isLoading: isGettingDraft } = useGetDraft(draftId);

  const defaultValues = {
    title: data?.data.data.title || "",
    subtitle: data?.data.data.subtitle || "",
    content: data?.data.data.content || "",
    coverImage: data?.data.data.coverImage || "",
  };

  const [post, setPost] = useState(defaultValues);
  const [editor, setEditor] = useState<Editor | null>(null);

  return (
    <div className="p-4 bg-background min-h-screen flex relative gap-6 grid-cols-4">
      {isGettingDraft ? (
        <Spinner />
      ) : (
        <postContext.Provider
          value={{
            post,
            setPost,
            editor,
            setEditor,
          }}
        >
          <SideBar />
          <div>
            <TextEditor defaultValues={defaultValues} />
          </div>
        </postContext.Provider>
      )}
    </div>
  );
}

export function usePostContext() {
  return useContext(postContext);
}
