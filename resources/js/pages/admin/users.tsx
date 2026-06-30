import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { index, edit as editRoute, destroy as destroyRoute } from '@/routes/admin/users';
import { Pencil, Trash2, AlertTriangle, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    image_prompts_count: number;
    created_at: string;
};

type PaginatedData = {
    data: User[];
    current_page: number;
    last_page: number;
    total: number;
};

type Props = {
    users: PaginatedData;
};

export default function AdminUsers({ users }: Props) {
    const [deletingUser, setDeletingUser] = useState<User | null>(null);

    const confirmDelete = () => {
        if (!deletingUser) return;
        router.visit(destroyRoute.url({ id: deletingUser.id }), {
            method: 'get',
            preserveScroll: true,
            onSuccess: (res) => {
                const { status, msg } = res.props?.flash as { status?: number; msg?: string };
                if (status === 200) toast.success(msg);
                if (status === 404) toast.success(msg);
            },
            onError: () => toast.error('User could not be deleted. Please try again later.'),
        });
    };

    return (
        <>
            <Head title="Manage Users" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Manage Users</h1>
                    <p className="text-muted-foreground">View and manage all registered users</p>
                </div>

                <div className="rounded-xl border bg-card shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b bg-muted/50">
                                    <th className="px-4 py-3 text-left font-medium">Name</th>
                                    <th className="px-4 py-3 text-left font-medium">Email</th>
                                    <th className="px-4 py-3 text-left font-medium">Role</th>
                                    <th className="px-4 py-3 text-center font-medium">Prompts</th>
                                    <th className="px-4 py-3 text-left font-medium">Joined</th>
                                    <th className="px-4 py-3 text-right font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.data.map(user => (
                                    <tr key={user.id} className="border-b last:border-0 hover:bg-muted/30">
                                        <td className="px-4 py-3 font-medium">{user.name}</td>
                                        <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
                                        <td className="px-4 py-3">
                                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${user.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-center text-muted-foreground">
                                            {user.image_prompts_count}
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => router.get(editRoute.url({ user: user.id }))}
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => setDeletingUser(user)}
                                                >
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {users.last_page > 1 && (
                        <div className="flex items-center justify-center gap-2 border-t px-4 py-3">
                            {Array.from({ length: users.last_page }, (_, i) => i + 1).map(page => (
                                <Button
                                    key={page}
                                    variant={page === users.current_page ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => router.get(index.url({ query: { page: page.toString() } }))}
                                >
                                    {page}
                                </Button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <Dialog open={!!deletingUser} onOpenChange={(open) => !open && setDeletingUser(null)}>
                {deletingUser && (
                    <DialogContent className="sm:max-w-xl">
                        <DialogHeader>
                            <DialogTitle>Delete User</DialogTitle>
                        </DialogHeader>
                        <div className="flex flex-col items-center text-center gap-4 py-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
                                <AlertTriangle className="h-7 w-7 text-destructive" />
                            </div>
                            <p className="text-sm text-muted-foreground max-w-md">
                                Are you sure you want to delete <strong>&ldquo;{deletingUser.name}&rdquo;</strong>? This action cannot be undone.
                            </p>
                            <div className="flex gap-3 mt-2">
                                <Button variant="outline" size="lg" onClick={() => setDeletingUser(null)}>
                                    Cancel
                                </Button>
                                <Button variant="destructive" size="lg" onClick={confirmDelete}>
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                </Button>
                            </div>
                        </div>
                    </DialogContent>
                )}
            </Dialog>
        </>
    );
}

AdminUsers.layout = {
    breadcrumbs: [
        {
            title: 'Admin Dashboard',
            href: '/admin/dashboard',
        },
        {
            title: 'Users',
            href: '/admin/users',
        },
    ],
};
