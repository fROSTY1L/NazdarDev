import { ReactNode } from "react";

export interface NavItem {
    key:string,
    href: string,
};

export interface LinkAction {
  key: string
  icon: React.ReactNode
  group: 'primary'
  type: 'link'
  href: string
  external?: boolean
}

export interface FunctionAction {
  key: string
  icon: React.ReactNode
  group: 'secondary'
  type: 'function'
  action: 'translate' | 'theme'
}

export type ActionButton = LinkAction | FunctionAction

