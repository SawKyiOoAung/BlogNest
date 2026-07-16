import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type Role } from '@/types/role';
import { type User } from '@/types/user';
import { useForm } from '@inertiajs/react';
import { Modal } from 'flowbite-react';
import {
    AlertCircle,
    CheckCircle2,
    Image as ImageIcon,
    Mail,
    Shield,
    UploadCloud,
    User as UserIcon,
    X,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { route } from 'ziggy-js';

interface Props {
    open: boolean;
    onClose: () => void;
    user: User;
    roles: Role[];
}

export default function EditUserModal({ open, onClose, user, roles }: Props) {
    const [imagePreview, setImagePreview] = useState<string | null>(
        user.profile_image ? `/${user.profile_image}` : null,
    );
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: user.name || '',
        email: user.email || '',
        password: user.password || '',
        profile_image: user?.profile_image || null,
        role_id: user.role?.id || 4,
        is_premium: 0,
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        setData('profile_image', file);

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route('users.update', user.id), {
            forceFormData: true,
            onSuccess: () => {
                onClose();
            },
        });
    }

    const isSuperAdmin = user.role?.id === 1;

    return (
        <Modal
            show={open}
            size="md"
            onClose={onClose}
            popup
            className="backdrop-blur-sm"
        >
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-white shadow-2xl">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 z-10 rounded-xl p-2 text-gray-400 transition-all hover:bg-gray-100 hover:text-gray-600"
                >
                    <X size={20} />
                </button>

                <div className="p-8">
                    {/* Header */}
                    <div className="mb-8 flex flex-col items-center text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--secondary-color)]/50 text-[var(--primary-color)]">
                            <UserIcon size={32} />
                        </div>
                        <h3 className="text-2xl font-black tracking-tight text-[var(--foreground)]">
                            Edit User Profile
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--text-secondary-color)]">
                            Update member information and permissions
                        </p>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        {/* Profile Image Section */}
                        <div className="mb-2 flex flex-col items-center">
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="group relative flex h-24 w-24 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-[var(--border)] transition-all hover:border-[var(--primary-color)] hover:bg-[var(--secondary-color)]/20"
                            >
                                {imagePreview ? (
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center text-gray-400 transition-colors group-hover:text-[var(--primary-color)]">
                                        <UploadCloud size={24} />
                                        <span className="mt-1 text-[8px] font-black tracking-widest uppercase">
                                            Photo
                                        </span>
                                    </div>
                                )}
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                                    <ImageIcon
                                        size={16}
                                        className="text-white"
                                    />
                                </div>
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageChange}
                                className="hidden"
                                accept="image/*"
                            />
                            <p className="mt-2 text-[10px] font-black tracking-widest text-[var(--text-secondary-color)] uppercase">
                                Click to change photo
                            </p>
                        </div>

                        <div className="space-y-4">
                            {/* Name */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="name"
                                    className="ml-1 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase"
                                >
                                    <UserIcon
                                        size={12}
                                        className="text-[var(--primary-color)]"
                                    />
                                    Full Name
                                </Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    placeholder="John Doe"
                                    className={`h-12 rounded-2xl border-[var(--border)] bg-gray-50/30 px-5 font-medium transition-all focus:ring-[var(--primary-color)] ${errors.name ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                />
                                {errors.name && (
                                    <p className="ml-1 text-[10px] font-bold tracking-wider text-red-500 uppercase">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="email"
                                    className="ml-1 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase"
                                >
                                    <Mail
                                        size={12}
                                        className="text-[var(--primary-color)]"
                                    />
                                    Email Address
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                    placeholder="john@example.com"
                                    className={`h-12 rounded-2xl border-[var(--border)] bg-gray-50/30 px-5 font-medium transition-all focus:ring-[var(--primary-color)] ${errors.email ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                />
                                {errors.email && (
                                    <p className="ml-1 text-[10px] font-bold tracking-wider text-red-500 uppercase">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Role Selection */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="role_id"
                                    className="ml-1 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase"
                                >
                                    <Shield
                                        size={12}
                                        className="text-[var(--primary-color)]"
                                    />
                                    User Role
                                </Label>
                                <div className="relative">
                                    <select
                                        id="role_id"
                                        value={data.role_id}
                                        onChange={(e) =>
                                            setData(
                                                'role_id',
                                                Number(e.target.value),
                                            )
                                        }
                                        disabled={isSuperAdmin}
                                        className={`h-12 w-full appearance-none rounded-2xl border border-[var(--border)] bg-gray-50/30 px-5 text-sm font-bold transition-all transition-colors outline-none hover:bg-gray-50 focus:ring-2 focus:ring-[var(--primary-color)] ${isSuperAdmin ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}`}
                                    >
                                        <option value={1}>Super Admin</option>
                                        <option value={2}>Admin</option>
                                        <option value={3}>Author</option>
                                        <option value={4}>User</option>
                                    </select>
                                    {!isSuperAdmin && (
                                        <div className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-gray-400">
                                            <Shield size={14} />
                                        </div>
                                    )}
                                </div>
                                {isSuperAdmin && (
                                    <div className="mt-1 ml-1 flex items-center gap-2 text-[10px] font-bold tracking-tight text-amber-600 uppercase">
                                        <AlertCircle size={12} />
                                        <span>
                                            Super Admin role cannot be modified
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3 pt-4">
                            <Button
                                type="submit"
                                disabled={processing}
                                className="flex h-14 items-center justify-center gap-3 rounded-2xl bg-[var(--primary-color)] text-[10px] font-black tracking-[0.2em] text-white uppercase shadow-[var(--primary-color)]/20 shadow-xl transition-all hover:bg-[var(--hover-primary-color)] active:scale-[0.98]"
                            >
                                <CheckCircle2 size={16} />
                                {processing ? 'Updating...' : 'Save Changes'}
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={onClose}
                                className="h-12 rounded-2xl text-[10px] font-black tracking-[0.2em] text-[var(--gray-color)] uppercase transition-all hover:bg-gray-50"
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </Modal>
    );
}
