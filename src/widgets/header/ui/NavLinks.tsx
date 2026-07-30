import { Link } from "@/shared/lib/i18n";
import { NAV_ITEMS } from "../model/constants";
import { BookOpen, BriefcaseBusiness, Calendar, Newspaper } from "lucide-react";

const NAV_ICONS = [
  <BriefcaseBusiness key={"experience-icon"}/>,
  <BookOpen key={"blog-icon"}/>,
  <Newspaper key={"publications-icon"}/>,
  <Calendar key={"letsTalk-icon"}/>
]

export const NavLinks = ({ t }: { t: (key: string) => string }) => (
      <>
        {NAV_ITEMS.map(({ href, key }, index) => (
          <Link key={key} href={href} className="flex gap-3 py-2 px-4 rounded-xl hover:bg-accent hover:text-accent-foreground transition-colors duration-150">
            <span className="lg:hidden">{NAV_ICONS[index]}</span>
            <span className="lg:inline">{t(key)}</span>
            </Link>
        ))}
      </>
    );