import { Link } from "react-router-dom";

type Blog = {
  id: number;
  title: string;
  subtitle?: string;
  authorId: number;
  createdAt: string;
  coverImage: string;
};

export default function BlogCard(props: Blog) {
  return (
    <Link
      to={`/posts/${props.id}`}
      className="grid gap-6 bg-cover bg-center bg-background text-foreground aspect-square rounded-t-4xl rounded-b-4xl"
      style={{ backgroundImage: `url('${props.coverImage}')` }}
    >
      <article className="flex flex-col gap-4 p-6 self-end bg-foreground/50 backdrop-blur text-background min-w-fit border-t rounded-b-4xl">
        <h2 className="font-bold font-display text-lg md:text-2xl ">
          {props.title}
        </h2>

        <p className="text-xs md:text-sm lg:text-base font-noto">
          {props.subtitle
            ? props.subtitle
            : "No subtitle available for this post"}
        </p>
      </article>
    </Link>
  );
}
