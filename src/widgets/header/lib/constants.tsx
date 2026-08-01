import { BookOpen, BriefcaseBusiness, Calendar, Newspaper, Sun } from "lucide-react";
import { ActionButton, NavItem } from "../model/types";
import { FaGithub, FaTelegramPlane } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export const NAV_ITEMS: NavItem[] = [
  { href: "/experience", key: "experience"},
  { href: "/blog", key: "blog"},
  { href: "/publications", key: "publications"},
  { href: "/letsTalk", key: "letsTalk"},
] as const;

export const NAV_ICONS = [
  <BriefcaseBusiness key={"experience-icon"}/>,
  <BookOpen key={"blog-icon"}/>,
  <Newspaper key={"publications-icon"}/>,
  <Calendar key={"letsTalk-icon"}/>
] as const;

export const ACTIONS_BUTTONS: ActionButton[] = [
  { 
    key: 'git', 
    icon: <FaGithub />, 
    group: 'primary',
    type: 'link',
    href: 'https://github.com/fROSTY1L',
    external: true
  },
  { 
    key: 'telegram', 
    icon: <FaTelegramPlane />, 
    group: 'primary',
    type: 'link',
    href: 'https://t.me/your-channel',
    external: true
  },
  { 
    key: 'email', 
    icon: <MdEmail />, 
    group: 'primary',
    type: 'link',
    href: 'mailto:your@email.com'
  },
  { 
    key: 'translate', 
    icon: <></>, 
    group: 'secondary',
    type: 'function',
    action: 'translate'
  },
  { 
    key: 'theming', 
    icon: <Sun />, 
    group: 'secondary',
    type: 'function',
    action: 'theme'
  },
] as const;