import { useFeed } from "./hooks/useFeed";
import BlogCard from "./components/BlogCard";
import { Spinner } from "@client/common/Loader";

export default function FeedPage() {
  const { data, isLoading } = useFeed();
  console.log(data?.data.data.posts);
  return (
    <div className="p-8 pt-20 md:p-10 lg:p-20  flex flex-col gap-4 ">
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <div className="grid first:col-span-full md:grid-cols-2  gap-8 items-stretch">
            {data?.data.data.posts.map(
              (post: {
                authorId: number;
                id: number;
                title: string;
                subtitle?: string;
                coverImage: string;
                authorName: string;
                createdAt: string;
              }) => (
                <BlogCard {...post} />
              ),
            )}
          </div>
        </>
      )}
    </div>
  );
}
