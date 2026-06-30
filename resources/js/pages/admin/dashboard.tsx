import { Head } from '@inertiajs/react';
import { Users, Image, Activity } from 'lucide-react';
import { dashboard } from '@/routes/admin';

type Stats = {
    total_users: number;
    total_prompts: number;
    recent_users: Array<{ id: number; name: string; email: string; created_at: string }>;
    recent_prompts: Array<{ id: number; title: string; user: { name: string }; created_at: string }>;
};

type Props = {
    stats: Stats;
};

export default function AdminDashboard({ stats }: Props) {
    return (
        <>
            <Head title="Admin Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Overview of your application</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                <Users className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Total Users</p>
                                <p className="text-3xl font-bold">{stats.total_users}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                <Image className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Total Prompts</p>
                                <p className="text-3xl font-bold">{stats.total_prompts}</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                <Activity className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Active</p>
                                <p className="text-3xl font-bold">Online</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <h2 className="font-semibold mb-4">Recent Users</h2>
                        <div className="space-y-3">
                            {stats.recent_users.map(user => (
                                <div key={user.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                                    <div>
                                        <p className="text-sm font-medium">{user.name}</p>
                                        <p className="text-xs text-muted-foreground">{user.email}</p>
                                    </div>
                                    <span className="text-xs text-muted-foreground">{new Date(user.created_at).toLocaleDateString()}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <h2 className="font-semibold mb-4">Recent Prompts</h2>
                        <div className="space-y-3">
                            {stats.recent_prompts.map(prompt => (
                                <div key={prompt.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                                    <div>
                                        <p className="text-sm font-medium">{prompt.title}</p>
                                        <p className="text-xs text-muted-foreground">by {prompt.user.name}</p>
                                    </div>
                                    <span className="text-xs text-muted-foreground">{new Date(prompt.created_at).toLocaleDateString()}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Admin Dashboard',
            href: dashboard(),
        },
    ],
};
