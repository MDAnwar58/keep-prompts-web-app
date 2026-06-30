import { Head, Link, usePage } from '@inertiajs/react';
import { Image, Search, Sparkles, ArrowRight } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { dashboard, login, register, contact } from '@/routes';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Stock Keep - Image Prompt Keeper" />

            <div className="flex min-h-screen flex-col bg-gradient-to-b from-background to-muted/30">
                <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                    <div className="container mx-auto flex h-16 items-center justify-between px-4">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                            <AppLogoIcon className="h-6 w-6 fill-current text-primary" />
                            <span>StockKeep</span>
                        </Link>

                        <nav className="flex items-center gap-4">
                            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">Home</Link>
                            <Link href={contact()} className="text-sm font-medium text-muted-foreground hover:text-foreground">Contact</Link>
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link href={login()} className="text-sm font-medium text-muted-foreground hover:text-foreground">Log in</Link>
                                    <Link
                                        href={register()}
                                        className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <main className="flex-1">
                    <section className="container mx-auto px-4 py-24 text-center">
                        <div className="mx-auto max-w-3xl space-y-8">
                            <div className="inline-flex items-center rounded-full border px-4 py-1 text-sm text-muted-foreground">
                                <Sparkles className="mr-2 h-4 w-4 text-primary" />
                                Your AI Image Prompt Collection
                            </div>
                            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                                Keep Your Best{' '}
                                <span className="text-primary">Image Prompts</span>{' '}
                                Organized
                            </h1>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                Store, manage, and explore your favorite stock image prompts all in one place.
                                Never lose a great prompt idea again.
                            </p>
                            <div className="flex items-center justify-center gap-4">
                                {auth.user ? (
                                    <Link
                                        href={dashboard()}
                                        className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
                                    >
                                        Go to Dashboard
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                ) : (
                                    <Link
                                        href={register()}
                                        className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
                                    >
                                        Start Free
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </section>

                    <section className="container mx-auto px-4 py-16">
                        <div className="grid gap-8 md:grid-cols-3">
                            <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                                    <Image className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="font-semibold text-lg mb-2">Store Prompts</h3>
                                <p className="text-sm text-muted-foreground">
                                    Save your favorite image prompts with titles and images for quick access.
                                </p>
                            </div>
                            <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                                    <Search className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="font-semibold text-lg mb-2">Browse Collection</h3>
                                <p className="text-sm text-muted-foreground">
                                    Easily browse and search through your entire prompt collection.
                                </p>
                            </div>
                            <div className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                                    <Sparkles className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="font-semibold text-lg mb-2">Extra Prompts</h3>
                                <p className="text-sm text-muted-foreground">
                                    Add extra prompt variations to any image for more creative options.
                                </p>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="border-t py-8">
                    <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} StockKeep. All rights reserved.
                    </div>
                </footer>
            </div>
        </>
    );
}
