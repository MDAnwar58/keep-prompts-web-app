import { Head, router } from '@inertiajs/react';
import { Image, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { prompts as promptsRoute } from '@/routes/admin/users';

type Prompt = {
    id: number;
    title: string;
    image_path: string;
    desc: string;
    created_at: string;
};

type PaginatedData = {
    data: Prompt[];
    current_page: number;
    last_page: number;
    total: number;
};

type User = {
    id: number;
    name: string;
    email: string;
};

type Props = {
    user: User;
    prompts: PaginatedData;
};

export default function UserPrompts({ user, prompts }: Props) {
    return (
        <>
            <Head title={`${user.name}'s Prompts`} />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => router.visit('/admin/users')}
                            className="mb-2 -ml-2"
                        >
                            <ArrowLeft className="mr-1 h-4 w-4" />
                            Back to Users
                        </Button>
                        <h1 className="text-2xl font-bold tracking-tight">{user.name}&rsquo;s Prompts</h1>
                        <p className="text-muted-foreground">{user.email} &middot; {prompts.total} total prompts</p>
                    </div>
                </div>

                {prompts.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <Image className="h-16 w-16 text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-medium">No prompts found</h3>
                        <p className="text-sm text-muted-foreground">This user hasn&rsquo;t created any prompts yet.</p>
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {prompts.data.map(prompt => (
                            <div
                                key={prompt.id}
                                className="group relative overflow-hidden rounded-xl border bg-card text-left shadow-sm transition-all hover:shadow-md"
                            >
                                <div className="aspect-[4/3] bg-muted flex items-center justify-center overflow-hidden">
                                    {prompt.image_path ? (
                                        <img
                                            src={prompt.image_path}
                                            alt={prompt.title}
                                            className="h-full w-full object-cover transition-transform group-hover:scale-105"
                                        />
                                    ) : (
                                        <Image className="h-12 w-12 text-muted-foreground/50" />
                                    )}
                                </div>
                                <div className="p-4">
                                    <h3 className="font-medium truncate">{prompt.title}</h3>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {new Date(prompt.created_at).toLocaleDateString()}
                                    </p>
                                    <p
                                        className="mt-2 text-xs text-muted-foreground line-clamp-2"
                                        dangerouslySetInnerHTML={{ __html: prompt.desc.replace(/<[^>]+>/g, '') }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {prompts.last_page > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-4">
                        {Array.from({ length: prompts.last_page }, (_, i) => i + 1).map(page => (
                            <Button
                                key={page}
                                variant={page === prompts.current_page ? 'default' : 'outline'}
                                size="sm"
                                                onClick={() => router.get(
                                                    promptsRoute.url({ id: user.id }, { query: { page: page.toString() } })
                                                )}
                            >
                                {page}
                            </Button>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

UserPrompts.layout = {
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
            title: 'Prompts',
            href: null,
        },
    ],
};
