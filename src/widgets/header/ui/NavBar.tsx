"use client";

import { Button } from "@/shared/ui/button";
import { Collapsible, CollapsibleContent } from "@/shared/ui/collapsible";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { NavLinks } from "./NavLinks";
import Actions from "./Actions";
import { Separator } from "@/shared/ui/separator";
import Logo from "./Logo";
import { cn } from "@/shared/lib/utils";

const NavBar = () => {
  const t = useTranslations("widgets.header");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(false)}
      />

      <div className="relative z-50 flex flex-col gap-2">
        <div className="flex justify-between items-center px-6 py-4 rounded-full bg-background">
          <Logo />

          <div className="hidden lg:flex">
            <NavLinks t={t} />
          </div>

          <div className="hidden lg:flex">
            <Actions />
          </div>

          <Button
            size="icon"
            className="bg-background hover:bg-secondary text-primary cursor-pointer lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </Button>
        </div>

        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleContent
            className="flex flex-col lg:hidden overflow-hidden rounded-2xl bg-background">
            <div className="py-4 px-6">
              <NavLinks t={t} />
              <Separator className="my-4" />
              <Actions />
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </>
  );
};

export default NavBar;