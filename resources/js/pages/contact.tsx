import { Form, Head, Link, router, usePage } from '@inertiajs/react';
import { Mail, MessageSquare, Image } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { home, login, register, dashboard } from '@/routes';
import { toast } from 'sonner';

export default function Contact() {
    const { auth } = usePage().props;
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        router.post('/contact', formData, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Your message has been sent successfully.');
                setFormData({ name: '', email: '', message: '' });
                setProcessing(false);
            },
            onError: (err) => {
                toast.error('There was an error sending your message. Please try again later.');
                setErrors(err);
                setProcessing(false);
            },
        });
    };

    return (
        <>
            <Head title="Contact Us" />

            <div className="flex min-h-screen flex-col bg-gradient-to-b from-background to-muted/30">
                <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                    <div className="container mx-auto flex h-16 items-center justify-between px-4">
                        <Link href={home()} className="flex items-center gap-2 font-bold text-xl">
                            <Image className="h-6 w-6 text-primary" />
                            <span>StockKeep</span>
                        </Link>
                        <nav className="flex items-center gap-4">
                            <Link href={home()} className="text-sm font-medium text-muted-foreground hover:text-foreground">Home</Link>
                            <span className="text-sm font-medium text-foreground">Contact</span>
                            {auth.user ? (
                                <Link href={dashboard()} className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90">Dashboard</Link>
                            ) : (
                                <>
                                    <Link href={login()} className="text-sm font-medium text-muted-foreground hover:text-foreground">Log in</Link>
                                    <Link href={register()} className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90">Sign up</Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <main className="flex-1 container mx-auto px-4 py-16">
                    <div className="mx-auto max-w-2xl space-y-8">
                        <div className="text-center space-y-4">
                            <div className="inline-flex items-center rounded-full border px-4 py-1 text-sm text-muted-foreground">
                                <Mail className="mr-2 h-4 w-4 text-primary" />
                                Get in Touch
                            </div>
                            <h1 className="text-4xl font-bold tracking-tight">Contact Us</h1>
                            <p className="text-lg text-muted-foreground">
                                Have a question or feedback? We'd love to hear from you.
                            </p>
                        </div>

                        <div className="rounded-xl border bg-card p-8 shadow-sm">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Name</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        placeholder="Your name"
                                    />
                                    <InputError message={errors.name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        required
                                        placeholder="your@email.com"
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="message">Message</Label>
                                    <Textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        required
                                        placeholder="Your message..."
                                        rows={5}
                                    />
                                    <InputError message={errors.message} />
                                </div>

                                <Button type="submit" className="w-full" disabled={processing}>
                                    {processing && <Spinner />}
                                    <MessageSquare className="mr-2 h-4 w-4" />
                                    Send Message
                                </Button>
                            </form>
                        </div>
                    </div>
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
