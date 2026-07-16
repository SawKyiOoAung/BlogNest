import { type Role } from '@/types/role';
import { Link, router } from '@inertiajs/react';
import {
    Calendar,
    Eye,
    Info,
    Pencil,
    Settings,
    ShieldCheck,
    Trash,
    User as UserIcon,
} from 'lucide-react';
import { useState } from 'react';
import { route } from 'ziggy-js';
import { Button } from '../ui/button';
import { DeleteModal } from './DeleteModal';
import EditRoleModal from './EditRoleModal';

export default function MyRoleCard({ role }: { role: Role }) {
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
    const [openEditRoleModal, setOpenEditRoleModal] = useState(false);

    const formatDate = (dateString: string) => {
        try {
            return new Intl.DateTimeFormat('en-us', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            }).format(new Date(dateString));
        } catch (e) {
            return dateString;
        }
    };

    const getRoleIcon = () => {
        const props = { size: 24, className: 'text-[var(--primary-color)]' };
        switch (role.name) {
            case 'Super Admin':
                return <ShieldCheck {...props} />;
            case 'Admin':
                return <Settings {...props} />;
            case 'Author':
                return <Pencil {...props} />;
            case 'User':
                return <UserIcon {...props} />;
            default:
                return <Info {...props} />;
        }
    };

    const getRoleDescription = () => {
        switch (role.name) {
            case 'Super Admin':
                return 'Full system access and security management';
            case 'Admin':
                return 'Manages users, blogs, and platform settings';
            case 'Author':
                return 'Can create, edit, and publish their own blogs';
            case 'User':
                return 'Basic access to read and interact with content';
            default:
                return 'Custom platform role';
        }
    };

    return (
        <div className="group relative mb-4 rounded-2xl border border-[var(--border)] bg-white p-5 transition-all duration-300 hover:border-[var(--primary-color)]/30 hover:shadow-md">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                {/* Icon Section */}
                <div className="flex-shrink-0">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--secondary-color)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                        {getRoleIcon()}
                    </div>
                </div>

                {/* Info Section */}
                <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-2">
                        <h3 className="truncate text-base font-bold text-[var(--foreground)] transition-colors group-hover:text-[var(--primary-color)]">
                            {role.name}
                        </h3>
                        <div className="rounded-full border border-[var(--primary-color)]/10 bg-[var(--secondary-color)] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[var(--primary-color)] uppercase">
                            System Role
                        </div>
                    </div>

                    <p className="line-clamp-1 text-sm leading-relaxed font-medium text-[var(--gray-color)]">
                        {getRoleDescription()}
                    </p>

                    <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-[var(--text-secondary-color)] uppercase">
                        <Calendar size={12} className="text-gray-400" />
                        <span>Created {formatDate(role.created_at)}</span>
                    </div>
                </div>

                {/* Actions Section */}
                <div className="flex w-full items-center justify-end gap-2 border-t border-gray-50 pt-4 sm:w-auto sm:border-0 sm:pt-0">
                    <Link
                        href={route('roles.show', role.id)}
                        title="View Permissions"
                    >
                        <Button
                            variant="outline"
                            size="icon"
                            className="size-10 rounded-xl border-[var(--border)] text-gray-500 transition-all hover:bg-[var(--secondary-color)]/50 hover:text-[var(--primary-color)]"
                        >
                            <Eye size={18} />
                        </Button>
                    </Link>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setOpenEditRoleModal(true)}
                        title="Edit Role"
                        className="size-10 rounded-xl border-[var(--border)] text-amber-500 transition-all hover:bg-amber-50 hover:text-amber-600"
                    >
                        <Pencil size={18} />
                    </Button>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => {
                            setOpenDeleteModal(true);
                            setSelectedRoleId(role.id);
                        }}
                        title="Delete Role"
                        className="size-10 rounded-xl border-[var(--border)] text-red-500 transition-all hover:bg-red-50 hover:text-red-600"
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
                    setSelectedRoleId(null);
                }}
                onConfirm={() => {
                    if (!selectedRoleId) return;
                    router.delete(route('roles.destroy', role.id), {
                        onFinish: () => {
                            setOpenDeleteModal(false);
                            setSelectedRoleId(null);
                        },
                    });
                }}
                deleteMessage={`Are you sure you want to delete the "${role.name}" role? This may affect user permissions.`}
            />

            <EditRoleModal
                open={openEditRoleModal}
                onClose={() => setOpenEditRoleModal(false)}
                role={role}
            />
        </div>
    );
}
