import { Link, useParams } from "react-router-dom";
import { useGetPost } from "./hooks/useGetPost";
import { Spinner } from "@client/common/Loader";
import { CommentForm } from "./comments/commentForm";

export function PostPage() {
  const queryParams = useParams();
  const postId = queryParams.id;

  const { data, isLoading } = useGetPost(postId!);

  console.log(data);

  if (isLoading) {
    return <Spinner />;
  }

  if (data) {
    const post = data.data.data.post;
    const author = data.data.data.author;
    return (
      <main className="p-6 md:px-20 flex flex-col gap-4 md:gap-10">
        <img
          src={post.coverImage}
          alt={post.title}
          className="italic text-sm object-cover object-center max-h-screen mx-auto m-b-10 aspect-video w-full"
        />

        <article className="flex flex-col gap-6 md:gap-10">
          <header className="text-center p-4 gap-2 grid">
            <h1 className="font-display text-3xl text-foreground">
              {post.title}
            </h1>
            <p className="text-foreground-200">{post.subtitle}</p>
            <p className="text-foreground-200">
              <Link
                to={`/users/${author.userId}`}
                className="text-foreground  underline font-display"
              >
                {author.username}
              </Link>{" "}
              - {new Date(post.createdAt).toDateString()}
            </p>
          </header>

          <section
            className="md:text-lg font-display max-w-prose mx-auto p-3 Prose-Mirror grid gap-2"
            dangerouslySetInnerHTML={{ __html: post.content }}
          ></section>
        </article>

        <footer className="flex flex-col items-center ">
          <h2>Add a comment:</h2>
          <CommentForm postId={postId as unknown as number} />
        </footer>
      </main>
    );
  }
}
