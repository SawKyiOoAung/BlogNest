import { Button } from '@/components/ui/button';
import { Link, usePage } from '@inertiajs/react';
import { Bell, Home, Menu, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { route } from 'ziggy-js';
import FlashSuccessMessage from './FlashSuccessMessage';
import ProfileSidebar from './ProfileSidebar';
import Img from '/public/storage/logo-removebg-preview.png';

interface Props {
    title: string;
    createButton?: React.ReactNode;
    children: React.ReactNode;
}

export default function DashboardLayout({
    title,
    children,
    createButton,
}: Props) {
    const { flash } = usePage().props as any;
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Auto-collapse on smaller screens
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setIsCollapsed(true);
            } else {
                setIsCollapsed(false);
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize(); // Initial check
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    

    return (
        <div className="flex min-h-screen flex-col bg-gray-50/50">
            {/* Flash Messages */}
            <div className="fixed top-5 right-5 z-[100] w-full max-w-md">
                <FlashSuccessMessage
                    message={flash.success}
                    key={flash?.flash_id}
                />
            </div>

            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-40 flex h-20 w-full items-center justify-between border-b border-[var(--border)] bg-white px-4 shadow-sm sm:px-8">
                <div className="flex items-center gap-4">
                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
                    >
                        {isMobileMenuOpen ? (
                            <X size={24} />
                        ) : (
                            <Menu size={24} />
                        )}
                    </button>

                    <Link href={route('home')}>
                        <img
                            src={Img}
                            alt="logo"
                            className="h-10 w-auto object-contain sm:h-12"
                        />
                    </Link>
                </div>

                <div className="flex items-center gap-3 sm:gap-6">
                    {/* Search & Notifications (Placeholders for fancy feel) */}
                    <div className="hidden items-center gap-4 text-gray-400 sm:flex">
                        <button className="p-2 transition-colors hover:text-[var(--primary-color)]">
                            <Search size={20} />
                        </button>
                        <button className="relative p-2 transition-colors hover:text-[var(--primary-color)]">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 size-2 rounded-full border-2 border-white bg-red-500"></span>
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href="/">
                            <Button
                                variant="outline"
                                className="hidden items-center gap-2 rounded-xl border-[var(--border)] text-[var(--gray-color)] hover:bg-[var(--secondary-color)]/30 hover:text-[var(--primary-color)] sm:flex"
                            >
                                <Home size={18} />
                                <span>Home</span>
                            </Button>
                        </Link>
                        {createButton}
                    </div>
                </div>
            </header>

            <div className="mx-auto flex w-full max-w-[1600px] flex-1 gap-6 p-4 sm:p-6 lg:p-8">
                {/* Sidebar - Desktop */}
                <div
                    className={`hidden transition-all duration-500 ease-in-out lg:block ${isCollapsed ? 'w-20' : 'w-64'}`}
                >
                    <ProfileSidebar
                        isCollapsed={isCollapsed}
                        setIsCollapsed={setIsCollapsed}
                    />
                </div>

                {/* Sidebar - Mobile Overlay */}
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 z-50 flex lg:hidden">
                        <div
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm"
                            onClick={() => setIsMobileMenuOpen(false)}
                        ></div>
                        <div className="relative h-full w-64 animate-in duration-300 slide-in-from-left">
                            <ProfileSidebar
                                isCollapsed={false}
                                setIsCollapsed={() =>
                                    setIsMobileMenuOpen(false)
                                }
                            />
                        </div>
                    </div>
                )}

                {/* Main Content Area */}
                <main className="min-w-0 flex-1">
                    <div className="flex min-h-[calc(100vh-160px)] flex-col overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-white shadow-sm">
                        {/* Page Header */}
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-white/50 px-6 py-6 backdrop-blur-md">
                            <h1 className="text-xl font-black tracking-tight text-[var(--foreground)]">
                                {title}
                            </h1>
                            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[var(--text-secondary-color)] uppercase">
                                <span>Dashboard</span>
                                <span className="text-gray-300">/</span>
                                <span className="text-[var(--primary-color)]">
                                    {title}
                                </span>
                            </div>
                        </div>

                        {/* Content Body */}
                        <div className="flex-1 p-6">
                            <div className="animate-in duration-500 fade-in slide-in-from-bottom-2">
                                {children}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
