import {
  BadgeCheckIcon,
  BellIcon,
  CreditCardIcon,
  Home,
  LogOutIcon,
  Menu,
  Sparkle,
  UtensilsCrossed,
} from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { NavLink } from "react-router-dom"

export function DropDownPlugin({loggedIn}:{loggedIn?:Boolean}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={!loggedIn?"outline":"ghost"} size="icon" className="rounded-lg w-auto h-auto p-1.5">
          {loggedIn?<Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>:   <Menu/>}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="border bg-[#ffffff8f] blur-in-3xl">
        <DropdownMenuGroup>
          {loggedIn?<><DropdownMenuItem>
            <BadgeCheckIcon />
            Account
          </DropdownMenuItem>
          <DropdownMenuItem>
            <BellIcon />
            Notifications
          </DropdownMenuItem></>:<><DropdownMenuItem>
            <NavLink
                to={"/"}
                className={({ isActive }) =>
                  isActive ? "text-primary flex gap-2 items-center underline" : " text-gray-700 flex gap-2 items-center"
                }
              >
                <Home/>
                Home
              </NavLink>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <NavLink
                to={"/recipes"}
                className={({ isActive }) =>
                  isActive ? "text-primary  flex gap-2 items-center underline" : " text-gray-700 flex gap-2 items-center"
                }
              >
            <UtensilsCrossed/>
                Recipes
              </NavLink>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <NavLink
                to={"/categories"}
                className={({ isActive }) =>
                  isActive ? "text-primary flex gap-2 items-center underline" : " text-gray-700 flex gap-2 items-center"
                }
              >
                <Sparkle/>
                Categories
              </NavLink>
          </DropdownMenuItem>
          </>}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
       {loggedIn&& <DropdownMenuItem className="border-t rounded-none">
          <LogOutIcon />
          Sign Out
        </DropdownMenuItem>}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
