"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

const MobileNavBar = () => {
  const navItem = [
    { label: "À propos de Yuma", href: "#" },
    { label: "Yuma Care", href: "#" },
    { label: "Promos", href: "#" },
  ];

  return (
    <Container className="md:hidden">
      <div className="space-y-4 py-5 text-slate-900">
        <div className="flex gap-3 text-sm flex-row items-center justify-between">
          <Link href="/" className="hover:text-slate-900">
            Yuma Production
          </Link>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              showCloseButton={false}
              className="bg-white"
            >
              <SheetHeader>
                <SheetTitle>Yuma Production</SheetTitle>
              </SheetHeader>
              <div className="px-4 flex flex-col gap-3 text-slate-600">
                {navItem.map((item, i) => (
                  <Link
                    href={item.href}
                    key={i}
                    className="focus:bg-gray-400 focus:text-black p-2 rounded-lg"
                  >
                    {item.label}
                  </Link>
                ))}

                <Button asChild variant="default">
                  <Link
                    href="/singin"
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-900 shadow-sm hover:bg-slate-50"
                  >
                    Inscription
                  </Link>
                </Button>
                <Button asChild variant="default">
                  <Link
                    href="/singup"
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-900 shadow-sm hover:bg-slate-50"
                  >
                    Connexion
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </Container>
  );
};

export default MobileNavBar;
