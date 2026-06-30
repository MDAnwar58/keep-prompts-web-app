import { Head, router } from '@inertiajs/react';
import { List, Plus, Pencil, Trash2, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

type PromptType = {
    id: number;
    name: string;
    created_at: string;
};

type PaginatedData = {
    data: PromptType[];
    current_page: number;
    last_page: number;
    total: number;
};

type Props = {
    promptTypes: PaginatedData;
};

export default function PromptTypes({ promptTypes }: Props) {
    const [creating, setCreating] = useState(false);
    const [newName, setNewName] = useState('');

    const [editingType, setEditingType] = useState<PromptType | null>(null);
    const [editName, setEditName] = useState('');

    const [deletingType, setDeletingType] = useState<PromptType | null>(null);

    const openCreate = () => {
        setNewName('');
        setCreating(true);
    };

    const createType = () => {
        if (!newName.trim()) return;

        router.post('/prompt-types', { name: newName }, {
            preserveScroll: true,
            onSuccess: (res) => {
                const { status, msg } = res.props?.flash as { status?: number; msg?: string };

                if (status === 200) {
                    toast.success(msg);
                    setCreating(false);
                    setNewName('');
                }
            },
            onError: () => toast.error('Failed to create prompt type.'),
        });
    };

    const openEdit = (type: PromptType) => {
        setEditingType(type);
        setEditName(type.name);
    };

    const saveEdit = () => {
        if (!editingType || !editName.trim()) return;

        router.post(`/prompt-types/${editingType.id}`, { name: editName }, {
            preserveScroll: true,
            onSuccess: (res) => {
                const { status, msg } = res.props?.flash as { status?: number; msg?: string };

                if (status === 200) {
                    toast.success(msg);
                    setEditingType(null);
                    setEditName('');
                }
            },
            onError: () => toast.error('Failed to update prompt type.'),
        });
    };

    const confirmDelete = () => {
        if (!deletingType) return;

        router.get(`/prompt-types/${deletingType.id}/delete`, {}, {
            preserveScroll: true,
            onSuccess: (res) => {
                const { status, msg } = res.props?.flash as { status?: number; msg?: string };

                if (status === 200) {
                    toast.success(msg);
                    setDeletingType(null);
                }
            },
            onError: () => toast.error('Failed to delete prompt type.'),
        });
    };

    return (
        <>
            <Head title="Prompt Types" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Prompt Types</h1>
                        <p className="text-muted-foreground">Manage prompt type categories</p>
                    </div>
                    <Button onClick={openCreate}>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Type
                    </Button>
                </div>

                {promptTypes.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <List className="h-16 w-16 text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-medium">No prompt types found</h3>
                        <p className="text-sm text-muted-foreground">Create your first prompt type to get started.</p>
                    </div>
                ) : (
                    <div className="rounded-xl border bg-card shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b bg-muted/50">
                                        <th className="px-4 py-3 text-left font-medium">Name</th>
                                        <th className="px-4 py-3 text-left font-medium">Created</th>
                                        <th className="px-4 py-3 text-right font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {promptTypes.data.map(type => (
                                        <tr key={type.id} className="border-b last:border-0 hover:bg-muted/30">
                                            <td className="px-4 py-3 font-medium">{type.name}</td>
                                            <td className="px-4 py-3 text-muted-foreground">
                                                {new Date(type.created_at).toLocaleDateString()}
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button variant="ghost" size="sm" onClick={() => openEdit(type)}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="sm" onClick={() => setDeletingType(type)}>
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {promptTypes.last_page > 1 && (
                            <div className="flex items-center justify-center gap-2 border-t px-4 py-3">
                                {Array.from({ length: promptTypes.last_page }, (_, i) => i + 1).map(page => (
                                    <Button
                                        key={page}
                                        variant={page === promptTypes.current_page ? 'default' : 'outline'}
                                        size="sm"
                                        onClick={() => router.get(`/prompt-types?page=${page}`)}
                                    >
                                        {page}
                                    </Button>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            <Dialog open={creating} onOpenChange={(open) => !open && setCreating(false)}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Create Prompt Type</DialogTitle>
                        <DialogDescription>Add a new prompt type category.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-2">
                        <div className="space-y-2">
                            <Label htmlFor="create-name">Name</Label>
                            <Input
                                id="create-name"
                                value={newName}
                                onChange={e => setNewName(e.target.value)}
                                placeholder="Enter type name..."
                                onKeyDown={e => e.key === 'Enter' && createType()}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setCreating(false)}>Cancel</Button>
                        <Button onClick={createType} disabled={!newName.trim()}>Create</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={!!editingType} onOpenChange={(open) => !open && setEditingType(null)}>
                {editingType && (
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Edit Prompt Type</DialogTitle>
                            <DialogDescription>Update the prompt type name.</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-2">
                            <div className="space-y-2">
                                <Label htmlFor="edit-name">Name</Label>
                                <Input
                                    id="edit-name"
                                    value={editName}
                                    onChange={e => setEditName(e.target.value)}
                                    placeholder="Enter type name..."
                                    onKeyDown={e => e.key === 'Enter' && saveEdit()}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setEditingType(null)}>Cancel</Button>
                            <Button onClick={saveEdit} disabled={!editName.trim()}>Save</Button>
                        </DialogFooter>
                    </DialogContent>
                )}
            </Dialog>

            <Dialog open={!!deletingType} onOpenChange={(open) => !open && setDeletingType(null)}>
                {deletingType && (
                    <DialogContent className="sm:max-w-xl">
                        <DialogHeader>
                            <DialogTitle>Delete Prompt Type</DialogTitle>
                            <DialogDescription>
                                Are you sure you want to delete <strong>&ldquo;{deletingType.name}&rdquo;</strong>? This action cannot be undone.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col items-center text-center gap-4 py-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
                                <AlertTriangle className="h-7 w-7 text-destructive" />
                            </div>
                            <div className="flex gap-3 mt-2">
                                <Button variant="outline" size="lg" onClick={() => setDeletingType(null)}>Cancel</Button>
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

PromptTypes.layout = {
    breadcrumbs: [
        {
            title: 'Prompt Types',
            href: '/prompt-types',
        },
    ],
};
