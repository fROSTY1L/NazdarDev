'use client';

import { Separator } from '@/shared/ui/separator';
import { ACTIONS_BUTTONS } from '../lib/constants';
import { Button } from '@/shared/ui/button';
import { FunctionAction, LinkAction } from '../model/types';
import { useLocale } from 'next-intl';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/shared/lib/i18n/navigation';
import { useTheme } from '@teispace/next-themes';
import { Moon, Sun } from 'lucide-react';
import { useMounted } from '@/shared/lib/hooks/use-mounted';

const Actions = () => {
  const { resolvedTheme, setTheme } = useTheme();

  const mounted = useMounted();

  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();

  const nextLocale = locale === 'ru' ? 'en' : 'ru';

  const primaryButtons = ACTIONS_BUTTONS.filter(
    btn => btn.group === 'primary'
  ) as LinkAction[];

  const secondaryButtons = ACTIONS_BUTTONS.filter(
    btn => btn.group === 'secondary'
  ) as FunctionAction[];

  const toggleLocale = () => {
    startTransition(() => {
      router.replace(pathname || '/', { locale: nextLocale });
    });
  };

  const handleFunctionAction = (action: FunctionAction['action']) => {
    switch (action) {
      case 'translate':
        toggleLocale();
        break;

      case 'theme':
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
        break;
    }
  };

  return (
    <div className="flex items-center justify-between w-full lg:w-auto lg:gap-1">
      <div className="flex gap-2">
        {primaryButtons.map(({ key, icon, href, external }) => (
          <Button
            key={key}
            size="lg"
            variant="ghost"
            className="hover:bg-accent hover:text-accent-foreground"
          >
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              {icon}
            </a>
          </Button>
        ))}
      </div>

      <div className="flex gap-2 items-center">
        <Separator orientation="vertical" className="hidden lg:block" />

        {secondaryButtons.map(({ key, action }) => (
          <Button
            key={key}
            size="lg"
            variant="ghost"
            onClick={() => handleFunctionAction(action)}
          >
            {key === 'translate' ? 
              (nextLocale.toUpperCase()) 
              : 
              mounted && resolvedTheme === 'dark' ? 
                <Sun /> 
                : 
                mounted ? 
                  <Moon /> 
                  : 
                  null }
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Actions;