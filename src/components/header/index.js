"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { UserButton } from "@clerk/nextjs";
import { Menu } from "lucide-react";
import Link from "next/link";

function Header({ user, profileInfo }) {
  const menuItems = [
    {
      name: "Home",
      path: "/",
      show: true,
    },
    {
      name: "Login",
      path: "/sign-in",
      show: !user,
    },
    {
      name: "Register",
      path: "/sign-up",
      show: !user,
    },
    {
      name: "Jobs",
      path: "/jobs",
      show: user,
    },
    {
      name:"Activity",
      path:"/activity",
      show: profileInfo?.role === "candidate",
    },
    {
      name:"Membership",
      path:"/membership",
      show: user,
    }
  ];

  return (
    <div>
      <header className="flex h-16 w-full shrink-0 items-center">
        <Sheet>
          <SheetTrigger asChild>
            <button className="lg:hidden flex p-2 rounded-md hover:bg-gray-100">
              <Menu />
              <span className="sr-only">Open menu</span>
            </button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>JOBSCO</SheetTitle>
            </SheetHeader>

            <div className="grid gap-2 py-6 px-4">
              {menuItems.map((item) => {
                if (item.show) {
                  return (
                    <Link
                      key={item.name}
                      href={item.path}
                      className="flex w-full py-2 font-semibold items-center text-lg"
                    >
                      {item.name}
                    </Link>
                  );
                }
                return null;
              })}
              {user && <UserButton afterSignOutUrl="/" />}
            </div>
          </SheetContent>
        </Sheet>
        <Link
          href="/"
          className="hidden lg:flex items-center text-2xl font-bold"
        >
          JOBSCO
        </Link>
        <nav className="ml-auto hidden lg:flex gap-6">
          {menuItems.map((item) => {
            if (item.show) {
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className="group inline-flex h-9 w-max items-center rounded-md px-4 py-2 text-sm font-medium"
                >
                  {item.name}
                </Link>
              );
            }
            return null;
          })}
          {user && <UserButton afterSignOutUrl="/" />}
        </nav>
      </header>
    </div>
  );
}

export default Header;
