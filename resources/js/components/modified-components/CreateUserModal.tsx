import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useForm } from '@inertiajs/react';
import { Modal } from 'flowbite-react';
import {
    CheckCircle2,
    Image as ImageIcon,
    Lock,
    Mail,
    UploadCloud,
    User,
    UserPlus,
    X,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { route } from 'ziggy-js';

interface Props {
    open: boolean;
    onClose: () => void;
}

export default function CreateUserModal({ open, onClose }: Props) {
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        profile_image: null as File | null,
        role_id: 4,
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
        } else {
            setImagePreview(null);
        }
    };

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route('users.store'), {
            forceFormData: true,
            onSuccess: () => {
                reset();
                setImagePreview(null);
                onClose();
            },
        });
    }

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
                            <UserPlus size={32} />
                        </div>
                        <h3 className="text-2xl font-black tracking-tight text-[var(--foreground)]">
                            Create New User
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[var(--text-secondary-color)]">
                            Add a new member to your community
                        </p>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        {/* Profile Image Upload */}
                        <div className="mb-2 flex flex-col items-center">
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className={`group relative flex h-24 w-24 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed transition-all ${
                                    imagePreview
                                        ? 'border-transparent'
                                        : 'border-[var(--border)] hover:border-[var(--primary-color)] hover:bg-[var(--secondary-color)]/20'
                                }`}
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
                            {errors.profile_image && (
                                <p className="mt-2 text-[10px] font-bold tracking-wider text-red-500 uppercase">
                                    {errors.profile_image}
                                </p>
                            )}
                        </div>

                        <div className="space-y-4">
                            {/* Name */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="name"
                                    className="ml-1 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase"
                                >
                                    <User
                                        size={12}
                                        className="text-[var(--primary-color)]"
                                    />
                                    Full Name
                                </Label>
                                <div className="relative">
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        placeholder="John Doe"
                                        className={`h-12 rounded-2xl border-[var(--border)] bg-gray-50/30 px-5 font-medium transition-all focus:ring-[var(--primary-color)] ${errors.name ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                    />
                                </div>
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

                            {/* Password */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="password"
                                    className="ml-1 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-[var(--text-secondary-color)] uppercase"
                                >
                                    <Lock
                                        size={12}
                                        className="text-[var(--primary-color)]"
                                    />
                                    Secure Password
                                </Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                    placeholder="••••••••"
                                    className={`h-12 rounded-2xl border-[var(--border)] bg-gray-50/30 px-5 font-medium transition-all focus:ring-[var(--primary-color)] ${errors.password ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                />
                                {errors.password && (
                                    <p className="ml-1 text-[10px] font-bold tracking-wider text-red-500 uppercase">
                                        {errors.password}
                                    </p>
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
                                {processing
                                    ? 'Creating...'
                                    : 'Confirm & Create User'}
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
