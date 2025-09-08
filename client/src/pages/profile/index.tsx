import { Spinner } from "@client/common/Loader";
import { useGetProfile } from "./hooks/useGetProfile";

function ProfilePage() {
  const { data: userProfile, isLoading } = useGetProfile();

  console.log(userProfile);
  return (
    <div className="md:p-10 lg:px-20">
      <header>{/* <h1 className="text-5xl">Profile page</h1> */}</header>

      <main className="">
        {isLoading ? (
          <Spinner />
        ) : (
          <>
            <header>
              <h2 className="text-bold font-display text-3xl lg:text-7xl">
                {userProfile.data.user.username}
              </h2>

              <p className="font-body">
                {userProfile.data.followerCount} followers
              </p>
            </header>
          </>
        )}
      </main>
    </div>
  );
}

export default ProfilePage;
