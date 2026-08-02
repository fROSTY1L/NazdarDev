"use client";
import { Button } from '@/shared/ui/button';
import { Collapsible, CollapsibleContent } from '@/shared/ui/collapsible';
import { Menu } from 'lucide-react';
import { useTranslations } from 'next-intl'
import { useState } from 'react';
import { NavLinks } from './NavLinks';
import Actions from './Actions';
import { Separator } from '@/shared/ui/separator';
import Logo from './Logo';


const NavBar = () => {
    const t = useTranslations('widgets.header');
    const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='flex flex-col gap-2'>
      <div className='flex justify-between items-center px-6 py-2 rounded-full bg-background'>
        <Logo />
        <div className='hidden lg:flex'>
          <NavLinks t={t}/>
        </div>
        <div className='hidden lg:flex'>
          <Actions />
        </div>
        
        <Button 
          size={"icon"} 
          className='bg-background hover:bg-secondary text-primary cursor-pointer lg:hidden' 
          onClick={() => setIsOpen(!isOpen)}
          >
          <Menu />
        </Button>
      </div>
      <Collapsible open={isOpen}>
            <CollapsibleContent className={'flex flex-col lg:hidden border rounded-2xl py-4 px-6'}>
             <NavLinks t={t}/>
             <Separator className='my-4'/>
             <Actions />
            </CollapsibleContent>
          </Collapsible>
    </div>
  )
}

export default NavBar
