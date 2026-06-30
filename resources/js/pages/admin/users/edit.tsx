import { Head, router, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { index, update } from '@/routes/admin/users';
import { toast } from 'sonner';

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
};

type Props = {
    user: User;
};

export default function EditUser({ user }: Props) {
    const { errors } = usePage<{ errors: Record<string, string> }>().props;
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [role, setRole] = useState(user.role);
    const [processing, setProcessing] = useState(false);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        router.post(
            update.url({ id: user.id }),
            { name, email, role },
            {
                onSuccess: (res) => {
                    const { status, msg } = res.props?.flash as { status?: number; msg?: string };
                    if (status === 200) toast.success(msg);
                },
                onError: () => toast.error("User could not be updated. Don't try again later."),
                onFinish: () => setProcessing(false),
            }
        );
    };

    return (
        <>
            <Head title="Edit User" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <Button variant="ghost" size="sm" asChild className="mb-4 -ml-2">
                        <a href={index.url()}>
                            <ArrowLeft className="mr-1 h-4 w-4" />
                            Back to Users
                        </a>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">Edit User</h1>
                    <p className="text-muted-foreground">
                        Update user details and role
                    </p>
                </div>

                <form onSubmit={submit} className="max-w-lg space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                        <InputError message={errors.email} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="role">Role</Label>
                        <Select value={role} onValueChange={setRole}>
                            <SelectTrigger id="role">
                                <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="user">User</SelectItem>
                                <SelectItem value="admin">Admin</SelectItem>
                            </SelectContent>
                        </Select>
                        <InputError message={errors.role} />
                    </div>

                    <div className="flex items-center gap-4">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Saving...' : 'Update User'}
                        </Button>
                        <Button variant="outline" asChild>
                            <a href={index.url()}>Cancel</a>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

EditUser.layout = {
    breadcrumbs: [
        {
            title: 'Admin Dashboard',
            href: '/admin/dashboard',
        },
        {
            title: 'Users',
            href: '/admin/users',
        },
        {
            title: 'Edit User',
            href: '/admin/users',
        },
    ],
};
