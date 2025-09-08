import { Link } from "react-router-dom";
import { useGetDrafts } from "./hooks/useGetDrafts";
import { Spinner } from "@client/common/Loader";
export default function DraftsPage() {
  const { data: drafts, isLoading: isFetchingDrafts } = useGetDrafts();

  const userDrafts: {
    drafts: {
      id: number;
      title: string;
      subtitle?: string;
      updatedAt: string;
    }[];
  } = drafts?.data;

  if (isFetchingDrafts) {
    return (
      <>
        <Spinner />
      </>
    );
  }

  if (userDrafts)
    return (
      <div className="p-6 md:p-10">
        {/* <p className="text-center">Drafts</p> */}

        <main className="grid grid-flow-row p-6">
          {userDrafts.drafts.map((draft) => (
            <Link
              to={`/drafts/${draft.id}`}
              className="border-b border-foreground p-4"
            >
              <article className="flex justify-between items-center gap-5 flex-wrap ">
                <h1>{draft.title}</h1>

                <span className="text-sm italic">
                  Updated {new Date(draft.updatedAt).toDateString()}
                </span>
              </article>
            </Link>
          ))}
        </main>
      </div>
    );
}
