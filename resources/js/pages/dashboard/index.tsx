import DashboardLayout from '@/components/modified-components/DashboardLayout';
import EditUserModal from '@/components/modified-components/EditUserModal';
import { Button } from '@/components/ui/button';
import { type Role } from '@/types/role';
import { type UserData } from '@/types/user';
import { Link, router, usePage } from '@inertiajs/react';
import { ArrowRight, Coins, Edit3, Lock, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { route } from 'ziggy-js';

/**
 * Type Definitions
 */
interface AuthProps {
    user: UserData & { credits: number };
}

interface PageProps {
    auth: AuthProps;
    [key: string]: any;
}

/**
 * User Profile Section with Credits
 */
function UserProfileSection({
    user,
    roles = [],
}: {
    user: UserData;
    roles?: Role[];
}) {
    const profileImageUrl = user.profile_image
        ? `/${user.profile_image}`
        : null;
    const [openEditUserModal, setOpenEditUserModal] = useState(false);

    return (
        <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 sm:p-8">
            <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
                {/* Profile Image */}
                <div className="flex-shrink-0">
                    <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 shadow-sm">
                        {profileImageUrl ? (
                            <img
                                src={profileImageUrl}
                                alt={user.name}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center">
                                <User className="h-12 w-12 text-slate-200" />
                            </div>
                        )}
                    </div>
                </div>

                {/* User Info & Credits */}
                <div className="flex-grow">
                    <h1 className="text-xl font-bold tracking-tight text-slate-900">
                        {user.name}
                    </h1>
                    <p className="mb-3 text-sm text-slate-500">{user.email}</p>

                    {/* Credits Display */}
                    <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                        <Coins
                            className="h-4 w-4 text-slate-600"
                            strokeWidth={2}
                        />
                        <span className="text-sm font-semibold text-slate-900">
                            {(user.credits ?? 0).toLocaleString()} Credits
                        </span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2 sm:flex-row">
                    <Link
                        href={route('credits.index')}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-slate-800 active:scale-95"
                    >
                        Buy Credits
                        <ArrowRight className="h-3 w-3" />
                    </Link>
                    <Button
                        onClick={() => setOpenEditUserModal(true)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-all hover:bg-slate-50 active:scale-95"
                    >
                        <Edit3 className="h-3 w-3" />
                        Edit Profile
                    </Button>
                </div>

                <EditUserModal
                    open={openEditUserModal}
                    onClose={() => setOpenEditUserModal(false)}
                    user={user}
                    roles={roles}
                />
            </div>
        </div>
    );
}

/**
 * Account Actions Section
 */
function AccountActions() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Security Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-slate-300">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50 text-slate-900">
                    <Lock className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-sm font-bold tracking-tight text-slate-900">
                    Security Settings
                </h3>
                <p className="mb-4 text-xs text-slate-500">
                    Update your password and manage security.
                </p>
                <Link
                    href={route('user-password.update')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:underline"
                >
                    Update Password
                    <ArrowRight className="h-3 w-3" />
                </Link>
            </div>

            {/* Logout Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-red-100 hover:bg-red-50/30">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-600">
                    <LogOut className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-sm font-bold tracking-tight text-slate-900">
                    Sign Out
                </h3>
                <p className="mb-4 text-xs text-slate-500">
                    End your current session.
                </p>
                <button
                    onClick={() => router.post(route('logout'))}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                >
                    Logout
                    <ArrowRight className="h-3 w-3" />
                </button>
            </div>
        </div>
    );
}

export default function Index({ roles = [] }: { roles?: Role[] }) {
    const { auth } = usePage<PageProps>().props;

    return (
        <DashboardLayout title='My Account'>
            <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
                {/* Profile Section with Credits */}
                <UserProfileSection user={auth.user} roles={roles} />

                {/* Account Actions */}
                <AccountActions />
            </div>
        </DashboardLayout>
    );
}
