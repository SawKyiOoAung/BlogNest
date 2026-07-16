import { Link, router, usePage } from '@inertiajs/react';
import {
    BookOpen,
    ChevronLeft,
    ChevronRight,
    LayoutGrid,
    LogOut,
    Pencil,
    Settings,
    ShieldCheck,
    Users,
} from 'lucide-react';
import { route } from 'ziggy-js';
import Profile_Image from '/storage/app/public/profile_image.png';

interface SidebarProps {
    isCollapsed: boolean;
    setIsCollapsed: (val: boolean) => void;
}

export default function ProfileSidebar({
    isCollapsed,
    setIsCollapsed,
}: SidebarProps) {
    const { auth, url } = usePage<{ auth: { user: any }; url: string }>().props;

    const isActive = (routeName: string) => {
        try {
            return url.startsWith(new URL(route(routeName)).pathname);
        } catch (e) {
            return false;
        }
    };

    const menuItems = [
        { name: 'Users', icon: Users, route: 'users.index', adminOnly: true },
        {
            name: 'Roles',
            icon: ShieldCheck,
            route: 'roles.index',
            adminOnly: true,
        },
        {
            name: 'Categories',
            icon: LayoutGrid,
            route: 'categories.index',
            adminOnly: true,
        },
        {
            name: 'My Blogs',
            icon: BookOpen,
            route: 'blogs.index',
            adminOnly: false,
        },
        {
            name: 'Create Blog',
            icon: Pencil,
            route: 'blogs.create',
            adminOnly: false,
        },
        { name: 'Settings', icon: Settings, route: 'user-password.edit', adminOnly: false },
    ];

    return (
        <aside
            className={`sticky top-5 flex h-[calc(100vh-40px)] flex-col overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-white shadow-sm transition-all duration-500 ease-in-out ${
                isCollapsed ? 'w-20' : 'w-64'
            }`}
        >
            {/* Collapse Toggle Button */}
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute top-12 -right-0 z-50 translate-x-1/2 rounded-full border border-[var(--border)] bg-white p-1 shadow-md transition-colors hover:text-[var(--primary-color)]"
            >
                {isCollapsed ? (
                    <ChevronRight size={16} />
                ) : (
                    <ChevronLeft size={16} />
                )}
            </button>

            {/* User Profile Section */}
            <div
                className={`cursor-pointer border-b border-[var(--border)] p-4 transition-all duration-300 ${isCollapsed ? 'items-center' : ''}`}
                onClick={() => {
                    router.visit(route('dashboard'))
                }}
            >
                <div
                    className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}
                >
                    <div className="relative flex-shrink-0">
                        <img
                            src={
                                auth.user.profile_image
                                    ? `/${auth.user.profile_image}`
                                    : Profile_Image
                            }
                            alt="profile"
                            className="size-10 rounded-full border-2 border-[var(--secondary-color)] object-cover"
                        />
                        <div className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-white bg-green-500"></div>
                    </div>
                    {!isCollapsed && (
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-[var(--foreground)]">
                                {auth.user.name}
                            </p>
                            <p className="truncate text-xs text-[var(--text-secondary-color)]">
                                {auth.user.email}
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="custom-scrollbar flex-1 overflow-y-auto px-3 py-6">
                <ul className="space-y-1.5">
                    {menuItems.map((item) => {
                        if (item.adminOnly && auth.user.role_id !== 1)
                            return null;

                        const active = item.route
                            ? isActive(item.route)
                            : false;
                        const Icon = item.icon;

                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.route ? route(item.route) : '#'}
                                    className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-300 ${
                                        active
                                            ? 'bg-[var(--primary-color)] text-white shadow-md'
                                            : 'text-[var(--gray-color)] hover:bg-[var(--secondary-color)] hover:text-[var(--primary-color)]'
                                    } ${isCollapsed ? 'justify-center' : ''}`}
                                    title={isCollapsed ? item.name : ''}
                                >
                                    <Icon
                                        size={20}
                                        className={`flex-shrink-0 ${active ? 'text-white' : 'transition-transform group-hover:scale-110'}`}
                                    />
                                    {!isCollapsed && (
                                        <span className="truncate">
                                            {item.name}
                                        </span>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Logout Section */}
            <div className="border-t border-[var(--border)] p-3">
                <button
                    onClick={() => router.post('/logout')}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-500 transition-all hover:bg-red-50 ${
                        isCollapsed ? 'justify-center' : ''
                    }`}
                    title={isCollapsed ? 'Logout' : ''}
                >
                    <LogOut
                        size={20}
                        className="flex-shrink-0 transition-transform group-hover:translate-x-1"
                    />
                    {!isCollapsed && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
}
