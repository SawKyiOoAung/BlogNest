import { Link } from '@inertiajs/react';
import {
    Facebook,
    Instagram,
    Mail,
    MapPin,
    Phone,
    Twitter,
} from 'lucide-react';
import Logo from '/storage/app/public/logo-removebg-preview.png';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-20 border-t border-[var(--border)] bg-white pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-20">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <Link href="/">
                            <img
                                src={Logo}
                                alt="blog nest logo"
                                className="h-12 w-auto object-contain"
                            />
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed text-[var(--gray-color)]">
                            Blog Nest is a community-driven blogging platform
                            where writers publish ideas and readers explore
                            perspectives through carefully crafted content.
                        </p>
                        <div className="space-y-3">
                            <p className="text-xs font-bold tracking-widest text-[var(--foreground)] uppercase">
                                Follow our journey
                            </p>
                            <div className="flex gap-4">
                                <Facebook className="h-5 w-5 cursor-pointer text-[var(--gray-color)] transition-all hover:scale-110 hover:text-[var(--primary-color)]" />
                                <Twitter className="h-5 w-5 cursor-pointer text-[var(--gray-color)] transition-all hover:scale-110 hover:text-[var(--primary-color)]" />
                                <Instagram className="h-5 w-5 cursor-pointer text-[var(--gray-color)] transition-all hover:scale-110 hover:text-[var(--primary-color)]" />
                            </div>
                        </div>
                    </div>

                    {/* Links Section */}
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="mb-6 text-sm font-bold tracking-wider text-[var(--foreground)] uppercase">
                                About Us
                            </h4>
                            <ul className="space-y-3 text-sm text-[var(--gray-color)]">
                                <li className="cursor-pointer transition-colors hover:text-[var(--primary-color)]">
                                    Organization
                                </li>
                                <li className="cursor-pointer transition-colors hover:text-[var(--primary-color)]">
                                    Our Clients
                                </li>
                                <li className="cursor-pointer transition-colors hover:text-[var(--primary-color)]">
                                    Our Partners
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="mb-6 text-sm font-bold tracking-wider text-[var(--foreground)] uppercase">
                                Information
                            </h4>
                            <ul className="space-y-3 text-sm text-[var(--gray-color)]">
                                <li className="cursor-pointer transition-colors hover:text-[var(--primary-color)]">
                                    How It Works
                                </li>
                                <li className="cursor-pointer transition-colors hover:text-[var(--primary-color)]">
                                    Subscriptions
                                </li>
                                <li className="cursor-pointer transition-colors hover:text-[var(--primary-color)]">
                                    Privacy & Data
                                </li>
                                <li className="cursor-pointer transition-colors hover:text-[var(--primary-color)]">
                                    Terms
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="space-y-6">
                        <h4 className="mb-6 text-sm font-bold tracking-wider text-[var(--foreground)] uppercase">
                            Contact Info
                        </h4>
                        <p className="text-sm leading-relaxed text-[var(--gray-color)]">
                            Feel free to reach out using the contact details
                            below.
                        </p>
                        <div className="space-y-4">
                            <div className="group flex items-start gap-4">
                                <div className="rounded-lg bg-[var(--secondary-color)]/50 p-2 text-[var(--primary-color)] transition-all group-hover:bg-[var(--primary-color)] group-hover:text-white">
                                    <MapPin className="h-4 w-4" />
                                </div>
                                <div className="text-sm">
                                    <p className="font-bold text-[var(--foreground)]">
                                        Address
                                    </p>
                                    <p className="text-[var(--gray-color)]">
                                        Wat Bowon Niwet, Bangkok 10200
                                    </p>
                                </div>
                            </div>

                            <div className="group flex items-start gap-4">
                                <div className="rounded-lg bg-[var(--secondary-color)]/50 p-2 text-[var(--primary-color)] transition-all group-hover:bg-[var(--primary-color)] group-hover:text-white">
                                    <Phone className="h-4 w-4" />
                                </div>
                                <div className="text-sm">
                                    <p className="font-bold text-[var(--foreground)]">
                                        Phone
                                    </p>
                                    <p className="text-[var(--gray-color)]">
                                        (+66) 081-60808090
                                    </p>
                                </div>
                            </div>

                            <div className="group flex items-start gap-4">
                                <div className="rounded-lg bg-[var(--secondary-color)]/50 p-2 text-[var(--primary-color)] transition-all group-hover:bg-[var(--primary-color)] group-hover:text-white">
                                    <Mail className="h-4 w-4" />
                                </div>
                                <div className="text-sm">
                                    <p className="font-bold text-[var(--foreground)]">
                                        Email
                                    </p>
                                    <p className="text-[var(--gray-color)]">
                                        kyiooaung45@gmail.com
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 md:flex-row">
                    <p className="text-xs font-medium text-[var(--text-secondary-color)]">
                        © {currentYear} Blog Nest. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-xs font-bold tracking-widest text-[var(--text-secondary-color)] uppercase">
                        <span className="cursor-pointer transition-colors hover:text-[var(--primary-color)]">
                            Privacy Policy
                        </span>
                        <span className="cursor-pointer transition-colors hover:text-[var(--primary-color)]">
                            Terms of Service
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
