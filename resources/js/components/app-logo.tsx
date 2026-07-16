// import AppLogoIcon from './app-logo-icon';
import { HugeiconsIcon } from '@hugeicons/react';
import { Columns2 } from 'lucide-react';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md text-sidebar-primary-foreground">
                {/* <AppLogoIcon className="size-5 fill-current text-white dark:text-black" /> */}
                <Columns2 size={140} strokeWidth={1.5} />
                
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    Blog Nest
                </span>
            </div>
        </>
    );
}
