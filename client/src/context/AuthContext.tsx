import { createContext, useContext, useState } from "react";

type User = {
  id: number;
  username: string;
  profileImage: string | null;
  createdAt: string;
  email: string;
};

const authContext = createContext<{
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
} | null>(null);

function AuthContext({ children }: { children: React.ReactNode }) {
  const localUser = localStorage.getItem("currentUser");
  const defaultUser = localUser ? JSON.parse(localUser) : null;
  const [user, setUser] = useState<User | null>(defaultUser);

  return (
    <authContext.Provider
      value={{
        user,
        setUser,
      }}
    >
      {children}
    </authContext.Provider>
  );
}

export function useAuthContext() {
  return useContext(authContext);
}

export default AuthContext;
