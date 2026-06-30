import { Head, router } from '@inertiajs/react';
import { Mail, Trash2, AlertTriangle, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { index as indexRoute } from '@/routes/admin/contacts';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';

type Contact = {
    id: number;
    name: string;
    email: string;
    message: string;
    created_at: string;
};

type PaginatedData = {
    data: Contact[];
    current_page: number;
    last_page: number;
    total: number;
};

type Props = {
    contacts: PaginatedData;
};

export default function AdminContacts({ contacts }: Props) {
    const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

    return (
        <>
            <Head title="User Contacts" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">User Contacts</h1>
                    <p className="text-muted-foreground">Messages submitted via the contact form</p>
                </div>

                {contacts.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <Mail className="h-16 w-16 text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-medium">No messages</h3>
                        <p className="text-sm text-muted-foreground">No contact messages yet.</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {contacts.data.map(contact => (
                            <button
                                key={contact.id}
                                onClick={() => setSelectedContact(contact)}
                                className="w-full text-left rounded-xl border bg-card p-4 shadow-sm transition-all hover:shadow-md"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <MessageSquare className="h-4 w-4 text-muted-foreground shrink-0" />
                                            <span className="font-medium truncate">{contact.name}</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-0.5">{contact.email}</p>
                                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{contact.message}</p>
                                    </div>
                                    <span className="text-xs text-muted-foreground shrink-0 ml-4">
                                        {new Date(contact.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                )}

                {contacts.last_page > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-4">
                        {Array.from({ length: contacts.last_page }, (_, i) => i + 1).map(page => (
                            <Button
                                key={page}
                                variant={page === contacts.current_page ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => router.get(indexRoute.url({ query: { page: page.toString() } }))}
                            >
                                {page}
                            </Button>
                        ))}
                    </div>
                )}
            </div>

            <Dialog open={!!selectedContact} onOpenChange={(open) => !open && setSelectedContact(null)}>
                {selectedContact && (
                    <DialogContent className="sm:max-w-xl">
                        <DialogHeader>
                            <DialogTitle>{selectedContact.name}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="text-sm text-muted-foreground">
                                {selectedContact.email} &middot; {new Date(selectedContact.created_at).toLocaleDateString()}
                            </div>
                            <div className="rounded-lg bg-muted p-4 text-sm whitespace-pre-wrap">
                                {selectedContact.message}
                            </div>
                        </div>
                    </DialogContent>
                )}
            </Dialog>
        </>
    );
}

AdminContacts.layout = {
    breadcrumbs: [
        {
            title: 'Admin Dashboard',
            href: '/admin/dashboard',
        },
        {
            title: 'Contacts',
            href: '/admin/contacts',
        },
    ],
};
