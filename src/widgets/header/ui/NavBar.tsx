"use client";
import { Button } from '@/shared/ui/button';
import { Collapsible, CollapsibleContent } from '@/shared/ui/collapsible';
import { Menu } from 'lucide-react';
import { useTranslations } from 'next-intl'
import { useState } from 'react';
import { NavLinks } from './NavLinks';


const NavBar = () => {
    const t = useTranslations('widgets.header');
    const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='flex flex-col gap-2'>
      <div className='flex justify-between items-center px-6 py-2 border rounded-full'>
        <div className="font-bold">Nazdar Dev</div>
        <div className='hidden lg:flex'>
          <NavLinks t={t}/>
        </div>
        <Button 
          size={"icon"} 
          className='bg-background hover:bg-secondary text-primary cursor-pointer lg:hidden ' 
          onClick={() => setIsOpen(!isOpen)}
          >
          <Menu />
        </Button>
      </div>
      <Collapsible open={isOpen}>
            <CollapsibleContent className={'flex flex-col lg:hidden border rounded-2xl py-2 px-2'}>
             <NavLinks t={t}/>
            </CollapsibleContent>
          </Collapsible>
    </div>
  )
}

export default NavBar
