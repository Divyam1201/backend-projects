import { logo } from "@/assets";
import { Button } from "@/components/ui/button";
import { MoveRight, Plus, Search } from "lucide-react";
import { NavLink } from "react-router-dom";
import { DropDownPlugin } from "./DropDownPlugin";
import { useState } from "react";
import { Input } from "./ui/input";
import NavLinkList from "./NavLinkList";
import { siteMap } from "@/utils/constant";

const Header = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [searchInput, setSearchInput] = useState({ visible: false, value: "" });
  return (
    <header className="w-full border-b-2 border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 px-2 md:px-6 h-20  z-999">
        {/* Logo */}
        <NavLink to={"/"}>
          <div className="flex items-center gap-0 md:gap-3 ">
            <img
              src={logo}
              alt="logo"
              className="h-8 w-8 md:h-12 md:w-12 object-contain"
            />
            <h1 className="text-lg lg:text-2xl font-semibold text-chocolate font-workSans">
              The Cook Book
            </h1>
          </div>
        </NavLink>

        <div>
          <NavLinkList listItem={siteMap} linkingType={"internalLinks"} />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 md:gap-3 max-w-max">
          {/* add recipe  */}

          <Button variant="ghost" className="cursor-pointer md:px-auto px-0">
            <NavLink
              to={"/add-recipe"}
              className={({ isActive }) =>
                isActive
                  ? "bg-secondary text-blue-700 underline p-2 rounded-lg flex justify-between md:px-4 items-center md:gap-2 w-auto h-auto"
                  : "bg-primary text-white p-2 md:px-4 rounded-lg flex justify-between items-center md:gap-2 w-auto h-auto"
              }
            >
              <span className="hidden md:flex text-sm!">Add Recipe</span>
              <Plus />
            </NavLink>
          </Button>

          {/* search recipe  */}
          <div>
            <Button
              variant="outline"
              className="cursor-pointer rounded-lg p-1.5 md:p-2 w-auto h-auto relative"
              onClick={() =>
                setSearchInput((prev) => ({ ...prev, visible: !prev.visible }))
              }
            >
              <Search />
            </Button>
            {searchInput.visible ? (
              <div className="absolute flex right-3 lg:right-10 top-16 items-center gap-1">
                <Input
                  className={`w-20 h-7 text-[8px] md:w-32 md:h-auto bg-white ${searchInput.value ? "text-black" : "text-gray-500"}`}
                  placeholder="search recipes"
                  onChange={(e) =>
                    setSearchInput((prev) => ({
                      ...prev,
                      value: e.target.value,
                    }))
                  }
                />
                <MoveRight className="font-bold border rounded-full bg-white md:p-1 p-0.5 w-4 h-4 md:w-6 md:h-6 text-2xl" />
              </div>
            ) : null}
          </div>

          {/* more actions  */}
          <div className={loggedIn ? "md:flex" : "md:hidden"}>
            <DropDownPlugin loggedIn={loggedIn} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
