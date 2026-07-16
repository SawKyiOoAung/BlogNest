import { type Role } from '@/types/role';
import { type User } from '@/types/user';
import { Link, router } from '@inertiajs/react';
import {
    Calendar,
    Eye,
    Mail,
    Pencil,
    ShieldCheck,
    Star,
    Trash,
} from 'lucide-react';
import { useState } from 'react';
import { route } from 'ziggy-js';
import { Button } from '../ui/button';
import { DeleteModal } from './DeleteModal';
import EditUserModal from './EditUserModal';
import Profile_Image from '/storage/app/public/profile_image.png';

export default function MyUserCard({
    user,
    roles,
}: {
    user: User;
    roles: Role[];
}) {
    const [openEditUserModal, setOpenEditUserModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

    const formatDate = (dateString: string) => {
        try {
            return new Intl.DateTimeFormat('en-us', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
            }).format(new Date(dateString));
        } catch (e) {
            return dateString;
        }
    };

    const isPremium = user.role.name !== 'User';

    return (
        <div className="group relative mb-4 rounded-2xl border border-[var(--border)] bg-white p-5 transition-all duration-300 hover:border-[var(--primary-color)]/30 hover:shadow-md">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                {/* Avatar Section */}
                <div className="relative flex-shrink-0">
                    <img
                        src={
                            user.profile_image
                                ? `/${user.profile_image}`
                                : Profile_Image
                        }
                        alt={user.name}
                        className="size-16 rounded-full border-2 border-[var(--secondary-color)] object-cover transition-colors group-hover:border-[var(--primary-color)]"
                    />
                    {isPremium && (
                        <div className="absolute -top-1 -right-1 rounded-full border-2 border-white bg-amber-400 p-1 text-white shadow-sm">
                            <Star size={10} fill="currentColor" />
                        </div>
                    )}
                </div>

                {/* Info Section */}
                <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-base font-bold text-[var(--foreground)]">
                            {user.name}
                        </h3>
                        <div className="flex items-center gap-1.5 rounded-full bg-[var(--secondary-color)] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[var(--primary-color)] uppercase">
                            <ShieldCheck size={12} />
                            {user.role.name}
                        </div>
                        {isPremium && (
                            <div className="flex items-center gap-1 rounded-full border border-amber-100 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-amber-600 uppercase">
                                <Star size={10} fill="currentColor" />
                                Premium
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col gap-x-4 gap-y-1 text-xs font-medium text-[var(--text-secondary-color)] sm:flex-row sm:items-center">
                        <div className="flex items-center gap-1.5">
                            <Mail size={14} className="text-gray-400" />
                            <span className="truncate">{user.email}</span>
                        </div>
                        <div className="hidden h-1 w-1 rounded-full bg-gray-300 sm:block" />
                        <div className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-gray-400" />
                            <span>Joined {formatDate(user.created_at)}</span>
                        </div>
                    </div>
                </div>

                {/* Actions Section */}
                <div className="flex w-full items-center justify-end gap-2 border-t border-gray-50 pt-4 sm:w-auto sm:border-0 sm:pt-0">
                    <Link
                        href={route('users.show', user.id)}
                        title="View Profile"
                    >
                        <Button
                            variant="outline"
                            size="icon"
                            className="size-9 rounded-xl border-[var(--border)] text-gray-500 transition-all hover:bg-[var(--secondary-color)]/50 hover:text-[var(--primary-color)]"
                        >
                            <Eye size={18} />
                        </Button>
                    </Link>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setOpenEditUserModal(true)}
                        title="Edit User"
                        className="size-9 rounded-xl border-[var(--border)] text-amber-500 transition-all hover:bg-amber-50 hover:text-amber-600"
                    >
                        <Pencil size={18} />
                    </Button>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => {
                            setOpenDeleteModal(true);
                            setSelectedUserId(user.id);
                        }}
                        title="Delete User"
                        className="size-9 rounded-xl border-[var(--border)] text-red-500 transition-all hover:bg-red-50 hover:text-red-600"
                    >
                        <Trash size={18} />
                    </Button>
                </div>
            </div>

            {/* Modals */}
            <DeleteModal
                open={openDeleteModal}
                onClose={() => {
                    setOpenDeleteModal(false);
                    setSelectedUserId(null);
                }}
                onConfirm={() => {
                    if (!selectedUserId) return;
                    router.delete(route('users.destroy', user.id), {
                        onFinish: () => {
                            setOpenDeleteModal(false);
                            setSelectedUserId(null);
                        },
                    });
                }}
                deleteMessage={`Are you sure you want to delete this user (${user.name}) account?`}
            />

            <EditUserModal
                open={openEditUserModal}
                onClose={() => setOpenEditUserModal(false)}
                user={user}
                roles={roles}
            />
        </div>
    );
}
