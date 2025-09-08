import { Link, NavLink } from "react-router-dom";
import { useAuthContext } from "@client/context/AuthContext";
import { requests } from "@client/lib/requests";
import { toast } from "sonner";
import { User } from "@shared/types";
// import { useState } from "react";

export default function Navbar() {
  // const [isMenuOpen, setMenuOpen] = useState(false);
  return (
    <header className="px-6 py-3 border-b md:px-10 lg:px-20 md:py-1 bg-background sticky top-0 w-full flex items-center justify-between font-body md:text-lg z-10">
      <Link to={"/"}>
        <h1 className="font-display font-semibold ">Irori</h1>
      </Link>
      <button className="md:hidden font-body">Menu</button>
      <NavLinks />
    </header>
  );
}

function NavLinks() {
  const { user, setUser } = useAuthContext()!;
  return (
    <nav className="hidden md:flex itmes-center justify-between p-4 md:gap-6">
      {!user ? (
        <NavLink
          to={"/login"}
          className={({ isActive }) =>
            isActive ? "underline underline-offset-4" : " "
          }
        >
          Log in
        </NavLink>
      ) : (
        <>
          <NavLink to={"/profile"}>Profile</NavLink>
          <NavLink to={"/new"}>Write</NavLink>
          <NavLink to={"/drafts"}>Drafts</NavLink>
          <button
            className="hover:no-underline"
            onClick={() => handleLogout(setUser)}
          >
            {" "}
            Logout
          </button>
        </>
      )}
    </nav>
  );
}

function handleLogout(
  setUser: React.Dispatch<React.SetStateAction<User | null>>,
) {
  requests
    .get("/auth/logout")
    .then(() => {
      setUser(null);
      localStorage.clear();
    })
    .catch(() => {
      toast.error("An error occured.", { description: "Log out failed." });
    });
}

// function MobileNav() {}
