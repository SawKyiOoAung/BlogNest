// import { login } from '@/routes';
import { login } from '@/routes';
import { Link, router, usePage } from '@inertiajs/react';
import { ChevronDown, Coins, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { route } from 'ziggy-js';
import { Button } from '../ui/button';
import Logo from '/storage/app/public/logo-removebg-preview.png';
import Profile_Image from '/storage/app/public/profile_image.png';

export default function Navbar() {
    const [openMenu, setOpenMenu] = useState(false);

    // Typing auth to include 'credits'
    const { auth, url } = usePage<{
        auth: {
            user: {
                id: number;
                name: string;
                email: string;
                profile_image?: string;
                credits: number; // Added typescript validation
            } | null;
        };
        url: string;
    }>().props;

    const [openDropdown, setOpenDropdown] = useState(false);

    // Helper to check if a link is active
    const isActive = (routeName: string) => {
        try {
            return url === new URL(route(routeName)).pathname;
        } catch (e) {
            return false;
        }
    };

    // Close mobile menu on window resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setOpenMenu(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const navLinks = [
        { name: 'Explore', route: 'home' },
        { name: 'Write', route: 'blogs.create' },
        { name: 'Buy Credits', route: 'credits.index' },
        { name: 'About', route: 'blog.about' },
    ];

    return (
        <header className="relative z-50 bg-white">
            <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between sm:h-24">
                    {/* Logo */}
                    <div className="flex flex-shrink-0 items-center">
                        <Link href={route('home')}>
                            <img
                                src={Logo}
                                alt="logo"
                                className="h-10 w-auto object-contain sm:h-12"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center space-x-4 md:flex lg:space-x-8">
                        <ul className="flex items-center space-x-6 font-semibold lg:space-x-8">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={route(link.route)}
                                        className={`transition-colors duration-200 hover:text-[var(--primary-color)] ${
                                            isActive(link.route)
                                                ? 'text-[var(--primary-color)]'
                                                : 'text-gray-600'
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <div className="ml-4 flex items-center space-x-4 border-l border-gray-100 pl-4">
                            {auth.user ? (
                                <div className="flex items-center gap-4">
                                    {/* Desktop Credit Pill - Refined */}
                                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--primary-color)]/20 bg-[var(--primary-color)]/5 px-4 py-2 transition-all duration-200 hover:border-[var(--primary-color)]/40 hover:bg-[var(--primary-color)]/8">
                                        <Coins
                                            className="h-4 w-4 text-[var(--primary-color)]"
                                            strokeWidth={2}
                                        />
                                        <span className="text-sm font-semibold text-[var(--primary-color)]">
                                            {auth.user.credits ?? 0}
                                        </span>
                                    </div>

                                    <div className="relative">
                                        <button
                                            onClick={() =>
                                                setOpenDropdown(!openDropdown)
                                            }
                                            className="group flex items-center gap-2 focus:outline-none"
                                        >
                                            <img
                                                src={
                                                    auth.user.profile_image
                                                        ? `/${auth.user.profile_image}`
                                                        : Profile_Image
                                                }
                                                alt="profile"
                                                className="size-9 rounded-full border border-gray-200 object-cover transition-colors group-hover:border-[var(--primary-color)]"
                                            />
                                            <ChevronDown
                                                className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${openDropdown ? 'rotate-180' : ''}`}
                                            />
                                        </button>

                                        {openDropdown && (
                                            <div className="absolute right-0 mt-3 w-48 animate-in rounded-xl border border-gray-100 bg-white py-2 shadow-xl duration-100 zoom-in-95 fade-in">
                                                <Link
                                                    href={route('dashboard')}
                                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[var(--secondary-color)] hover:text-[var(--primary-color)]"
                                                >
                                                    Profile / Dashbaord
                                                </Link>
                                                {/* <Link
                                                    href="#"
                                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[var(--secondary-color)] hover:text-[var(--primary-color)]"
                                                >
                                                    Dashboard
                                                </Link> */}
                                                <div className="my-1 border-t border-gray-50" />
                                                <button
                                                    onClick={() =>
                                                        router.post(
                                                            route('logout'),
                                                        )
                                                    }
                                                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                                                >
                                                    Logout
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <Link
                                        href={login()}
                                        className="text-sm font-semibold text-gray-600 transition-colors hover:text-[var(--primary-color)]"
                                    >
                                        Sign In
                                    </Link>
                                    <Link href={route('register')}>
                                        <Button className="rounded-full bg-[var(--primary-color)] px-6 text-white hover:bg-[var(--hover-primary-color)]">
                                            Get Started
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setOpenMenu(!openMenu)}
                            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 focus:outline-none"
                        >
                            {openMenu ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Navigation Overlay */}
            {openMenu && (
                <div className="absolute top-full right-0 left-0 animate-in border-b border-gray-100 bg-white shadow-2xl duration-200 slide-in-from-top-2 md:hidden">
                    <div className="space-y-1 px-4 pt-2 pb-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={route(link.route)}
                                onClick={() => setOpenMenu(false)}
                                className={`block rounded-xl px-4 py-3 text-base font-semibold ${
                                    isActive(link.route)
                                        ? 'bg-[var(--secondary-color)] text-[var(--primary-color)]'
                                        : 'text-gray-600 hover:bg-gray-50'
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        {!auth.user && (
                            <div className="mt-4 space-y-2 border-t border-gray-50 pt-4">
                                <Link
                                    href={login()}
                                    className="block rounded-xl px-4 py-3 text-base font-semibold text-gray-600 hover:bg-gray-50"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="block w-full"
                                >
                                    <Button className="w-full rounded-xl bg-[var(--primary-color)] py-6 text-base text-white hover:bg-[var(--hover-primary-color)]">
                                        Get Started
                                    </Button>
                                </Link>
                            </div>
                        )}

                        {auth.user && (
                            <div className="mt-4 border-t border-gray-50 pt-4">
                                <div className="flex items-center justify-between gap-3 px-4 py-3">
                                    <div className="flex min-w-0 items-center">
                                        <img
                                            src={
                                                auth.user.profile_image
                                                    ? `/${auth.user.profile_image}`
                                                    : Profile_Image
                                            }
                                            alt="profile"
                                            className="size-10 flex-shrink-0 rounded-full border border-gray-200 object-cover"
                                        />
                                        <div className="ml-3 min-w-0">
                                            <div className="truncate text-base font-bold text-gray-800">
                                                {auth.user.name}
                                            </div>
                                            <div className="truncate text-sm text-gray-500">
                                                {auth.user.email}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Mobile Credit Pill - Refined */}
                                    <div className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full border border-[var(--primary-color)]/20 bg-[var(--primary-color)]/5 px-3 py-1.5 transition-all duration-200">
                                        <Coins
                                            className="h-3.5 w-3.5 text-[var(--primary-color)]"
                                            strokeWidth={2}
                                        />
                                        <span className="text-xs font-semibold text-[var(--primary-color)]">
                                            {auth.user.credits ?? 0}
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-3 space-y-1">
                                    <Link
                                        href={route('dashboard')}
                                        className="block rounded-xl px-4 py-3 text-base font-semibold text-gray-600 hover:bg-gray-50"
                                    >
                                        Profile
                                    </Link>
                                    <button
                                        onClick={() =>
                                            router.post(route('logout'))
                                        }
                                        className="block w-full rounded-xl px-4 py-3 text-left text-base font-semibold text-red-600 hover:bg-red-50"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}
