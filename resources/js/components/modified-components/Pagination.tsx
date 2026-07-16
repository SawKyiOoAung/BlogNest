
import { PaginationLink } from '@/types/pagination';
import { router } from '@inertiajs/react';
import { PaginationButton } from 'flowbite-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination ({ links } : { links : PaginationLink[]}) {

    return (
        <>
            <div className="mt-3 mb-3">
                <ul className="flex space-x-1 text-sm place-content-center">
                    {links.map((link, index) => {
                        const isPrev = link.label === '&laquo; Previous';
                        const isNext = link.label === 'Next &raquo;';

                        return (
                            <li key={index} className="block">
                                <PaginationButton
                                    disabled={!link.url}
                                    onClick={() =>
                                        link.url && router.visit(link.url)
                                    }
                                    className={`rounded-sm px-4 py-2.5 ${link.active ? 'text-(--primary-color)' : ''} ${!link.label ? 'cursor-not-allowed' : 'cursor-pointer'} `}
                                >
                                    {isPrev ? (
                                        <ChevronLeft />
                                    ) : isNext ? (
                                        <ChevronRight />
                                    ) : (
                                        link.label
                                    )}
                                </PaginationButton>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </>
    );
}
