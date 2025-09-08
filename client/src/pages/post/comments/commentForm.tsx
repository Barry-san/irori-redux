import { useForm } from "react-hook-form";
import { REQUIRED_FIELD_MESSAGE } from "@client/constants";
import { useCreateComment } from "../hooks/useCreateComment";
import { toast } from "sonner";
import { Spinner } from "@client/common/Loader";

type Comment = {
  content: string;
};

export function CommentForm({ postId }: { postId: number }) {
  const { mutate: createComment, isPending: isCreatingComment } =
    useCreateComment();
  const { register, formState, handleSubmit, reset } = useForm<Comment>();
  const { errors } = formState;

  function submitComment(data: Comment) {
    createComment(
      { comment: data, postId },
      {
        onSuccess: () => {
          toast.success("Comment added.");
          reset();
        },
        onError: () => {
          toast.error(
            "An error occured while adding comment. Please try again",
          );
        },
      },
    );
  }

  return (
    <form
      className="grid grid-flow-row gap-4"
      onSubmit={handleSubmit(submitComment)}
    >
      <textarea
        className="bg-background-200 p-3"
        onSubmit={handleSubmit(submitComment)}
        {...register("content", {
          required: {
            value: true,
            message: REQUIRED_FIELD_MESSAGE,
          },
          max: {
            value: 400,
            message: "Maximum of 400 characters",
          },
          min: {
            value: 3,
            message: "Minimum of 3 characters",
          },
        })}
        cols={30}
      />

      {errors.content ? <p>{errors.content.message} </p> : null}

      <button
        type="submit"
        disabled={isCreatingComment}
        className="px-3 py-2 rounded border border-foreground"
      >
        {isCreatingComment ? <Spinner /> : <span>Submit</span>}
      </button>
    </form>
  );
}
