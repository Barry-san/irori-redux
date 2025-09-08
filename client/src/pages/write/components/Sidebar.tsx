import { toast } from "sonner";
import { usePostContext } from "..";
import { useUploadPost } from "../hooks/useUploadPost";
import { ImageUpload } from "./imageUpload";
import { z } from "zod";
import { useUploadDraft } from "../hooks/useUploadDraft";

const ValidPost = z.object({
  title: z
    .string()
    .trim()
    .min(5, { error: "Minimum of 5 characters" })
    .max(250, { error: "maximum of 5 characters" }),

  subtitle: z
    .string()
    .trim()
    .max(400, { error: "400 characters max" })
    .optional(),

  coverImage: z.url({ error: "Please upload a cover image." }),

  content: z
    .string()
    .trim()
    .min(10, { error: "Post must contain at least 5 characters." }),
});

export function SideBar() {
  const { post } = usePostContext()!;

  function handleSubmitPost() {
    const p = ValidPost.safeParse({ ...post });
    if (!p.success) {
      p.error.issues.forEach((err) =>
        toast.error(err.path.join(" "), { description: err.message }),
      );
      return;
    }

    uploadPost(post, {
      onError: () => {
        toast.error("Something went wrong uploading post.", {
          description: "please check your connection and try again",
        });
      },

      onSuccess: () => {
        toast.success("Post Uploaded!");
      },
    });
  }

  function handleSubmitDraft() {
    console.log(post);
    if (!post.title) {
      toast.error("Draft must contain a title.");
      return;
    }

    uploadDraft(post, {
      onSuccess: () => {
        toast.success("Saved as draft.");
      },
      onError: () => {
        toast.error("Something went wrong.", {
          description: "An error occured while saving draft. Please try again",
        });
      },
    });
  }

  const { mutate: uploadPost, isPending: isUploadingPost } = useUploadPost();

  const { mutate: uploadDraft, isPending: isUploadingDraft } = useUploadDraft();

  return (
    <aside className="grid gap-6 sticky md:p-6 top-24 z-10 h-fit max-h-[40vh] w-fit border-foreground  p-2">
      <ImageUpload />
      <div className="grid gap-3">
        <button
          className="px-6 py-2 border-foreground rounded border"
          onClick={handleSubmitDraft}
          disabled={isUploadingDraft || isUploadingPost}
        >
          Save as draft
        </button>
        <button
          className="px-6 py-2 border-foreground rounded border bg-foreground-200 text-background"
          onClick={handleSubmitPost}
          disabled={isUploadingDraft || isUploadingPost}
        >
          Publish
        </button>
      </div>
    </aside>
  );
}
