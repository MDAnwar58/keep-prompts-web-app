import { Head, Link, usePage } from '@inertiajs/react';
import { Image, Sparkles, ArrowRight, Plus } from 'lucide-react';
import { dashboard } from '@/routes';
import { index } from '@/routes/prompts';
import type { Auth } from '@/types';

type PageProps = {
    auth: Auth;
};

export default function Dashboard() {
    const { auth } = usePage<PageProps>().props;

    return (
        <>
            <Head title="Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Welcome back, {auth.user.name}
                    </h1>
                    <p className="text-muted-foreground">
                        Manage your image prompts from here.
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Link
                        href="/prompts/add"
                        className="group relative overflow-hidden rounded-xl border bg-card p-6 text-card-foreground shadow-sm transition-all hover:shadow-md"
                    >
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                <Plus className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-muted-foreground">Create</p>
                                <p className="text-lg font-semibold">Make Prompt</p>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                        </div>
                    </Link>

                    <Link
                        href={index()}
                        className="group relative overflow-hidden rounded-xl border bg-card p-6 text-card-foreground shadow-sm transition-all hover:shadow-md"
                    >
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                <Image className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-muted-foreground">Browse</p>
                                <p className="text-lg font-semibold">Image Prompts</p>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                        </div>
                    </Link>

                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                <Sparkles className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Quick Tip</p>
                                <p className="text-sm font-medium">Click on any prompt to view details and add extra prompts</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative min-h-[40vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <div className="flex h-full items-center justify-center p-8 text-center">
                        <div className="max-w-md">
                            <Image className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
                            <h2 className="text-xl font-semibold mb-2">Your Prompt Collection</h2>
                            <p className="text-sm text-muted-foreground mb-6">
                                Start exploring your image prompts or create new ones to build your collection.
                            </p>
                            <Link
                                href="/prompts/add"
                                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
                            >
                                Make a Prompt
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
