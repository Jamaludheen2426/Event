'use client';

import { useAuth, useLogout } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { usePathname } from 'next/navigation';

// ── Pages that should NOT render inside the admin shell ──
const NO_SHELL_ROUTES = ['/', '/landing', '/about', '/pricing'];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user } = useAuth();
    const logout = useLogout();
    const pathname = usePathname();

    // If current route is a public/landing page → render children ONLY, no shell
    const isPublicPage = NO_SHELL_ROUTES.includes(pathname);
    if (isPublicPage) {
        return <>{children}</>;
    }

    // Otherwise render the full admin shell as normal
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold bg-indigo-600 text-white px-2 py-0.5 rounded-lg">E</span>
                            <span className="text-xl font-bold text-slate-900 tracking-tight">Evently</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="hidden sm:block text-right">
                                <p className="text-sm font-medium text-slate-900">{user?.email}</p>
                                <p className="text-xs text-slate-500 capitalize">{user?.role?.name || 'Client'}</p>
                            </div>
                            <Separator orientation="vertical" className="h-8 hidden sm:block" />
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => logout.mutate()}
                                className="text-slate-700 hover:text-indigo-600 transition-colors"
                            >
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>
            <main className="flex-1 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {children}
                </div>
            </main>
            <footer className="bg-white border-t border-slate-200 py-6 mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-sm">
                    &copy; {new Date().getFullYear()} Evently Management. All rights reserved.
                </div>
            </footer>
        </div>
    );
}