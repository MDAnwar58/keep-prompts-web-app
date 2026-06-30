import { Link, router, usePage } from '@inertiajs/react';
import { LogOut, Settings, LayoutDashboard, Shield } from 'lucide-react';
import {
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { UserInfo } from '@/components/user-info';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { logout, dashboard } from '@/routes';
import { dashboard as adminDashboard } from '@/routes/admin';
import { edit as adminEdit } from '@/routes/admin/profile';
import { edit } from '@/routes/profile';
import type { Auth, User } from '@/types';

type PageProps = {
    auth: Auth;
};

type Props = {
    user: User;
};

export function UserMenuContent({ user }: Props) {
    const page = usePage<PageProps>();
    const { auth } = page.props;
    const url = page.url;
    const isAdmin = (auth.user as any)?.role === 'admin';
    const isUserPanel = url === '/dashboard';
    const cleanup = useMobileNavigation();

    const handleLogout = () => {
        cleanup();
        router.flushAll();
    };

    const settingsHref = isAdmin ? adminEdit() : edit();

    return (
        <>
            <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <UserInfo user={user} showEmail={true} />
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                    <Link
                        className="block w-full cursor-pointer"
                        href={settingsHref}
                        prefetch
                        onClick={cleanup}
                    >
                        <Settings className="mr-2" />
                        Settings
                    </Link>
                </DropdownMenuItem>
                {isAdmin && (
                    <DropdownMenuItem asChild>
                        <Link
                            className="block w-full cursor-pointer"
                            href={isUserPanel ? adminDashboard() : dashboard()}
                            prefetch
                            onClick={cleanup}
                        >
                            {isUserPanel ? <Shield className="mr-2" /> : <LayoutDashboard className="mr-2" />}
                            {isUserPanel ? 'Admin Panel' : 'User Panel'}
                        </Link>
                    </DropdownMenuItem>
                )}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
                <Link
                    className="block w-full cursor-pointer"
                    href={logout()}
                    as="button"
                    onClick={handleLogout}
                    data-test="logout-button"
                >
                    <LogOut className="mr-2" />
                    Log out
                </Link>
            </DropdownMenuItem>
        </>
    );
}
