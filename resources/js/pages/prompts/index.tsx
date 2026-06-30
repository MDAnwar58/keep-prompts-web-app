import { Head, router, usePage } from '@inertiajs/react';
import { Image, Search, Pencil, Trash2, X, AlertTriangle, Download } from 'lucide-react';
import { toast } from 'sonner';
import { useState, useRef, useEffect } from 'react';
import InputError from '@/components/input-error';
import RichEditor from '@/components/rich-editor';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { index, update as updateRoute, destroy as destroyRoute } from '@/routes/prompts';

type PromptType = {
    id: number;
    name: string;
};

type Prompt = {
    id: number;
    title: string;
    image_path: string;
    desc: string;
    extra_desc: string | null;
    prompt_type_id: number | null;
    prompt_type: PromptType | null;
    user: { name: string };
    created_at: string;
};

type PaginatedData = {
    data: Prompt[];
    current_page: number;
    last_page: number;
    total: number;
};

type Props = {
    prompts: PaginatedData;
    search?: string;
    promptTypes?: PromptType[];
};

export default function Prompts({ prompts, search, promptTypes = [] }: Props) {
    const { errors } = usePage<{ errors: Record<string, string> }>().props;
    const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
    const [deletingPrompt, setDeletingPrompt] = useState<Prompt | null>(null);
    const [editableTitle, setEditableTitle] = useState('');
    const [editableDesc, setEditableDesc] = useState('');
    const [editableImage, setEditableImage] = useState<File | null>(null);
    const [editablePreview, setEditablePreview] = useState<string | null>(null);
    const [editablePromptTypeId, setEditablePromptTypeId] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState(search ?? '');
    const [filterType, setFilterType] = useState<string>('');
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;

            return;
        }

        const timer = setTimeout(() => {
            router.get(
                index.url({ query: { search: searchQuery || undefined, prompt_type_id: filterType || undefined } }),
                {},
                { preserveState: true, replace: true }
            );
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery, filterType]);

    useEffect(() => {
        return () => {
            isFirstRender.current = true;
        };
    }, []);
    const [editing, setEditing] = useState(false);
    const [processing, setProcessing] = useState(false);
    const pendingPrompt = useRef<Prompt | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const openModal = (prompt: Prompt) => {
        setSelectedPrompt(prompt);
        setEditableTitle(prompt.title);
        setEditableDesc(prompt.desc);
        setEditableImage(null);
        setEditablePreview(null);
        setEditablePromptTypeId(prompt.prompt_type_id?.toString() ?? '');
        setEditing(false);
    };

    const closeModal = () => {
        setSelectedPrompt(null);
        setEditableTitle('');
        setEditableDesc('');
        setEditableImage(null);
        setEditablePreview(null);
        setEditablePromptTypeId('');
        setEditing(false);
    };

    const startEditing = () => {
        if (!selectedPrompt) {
            return;
        }

        setEditableTitle(selectedPrompt.title);
        setEditableDesc(selectedPrompt.desc);
        setEditableImage(null);
        setEditablePreview(null);
        setEditablePromptTypeId(selectedPrompt.prompt_type_id?.toString() ?? '');
        setEditing(true);
    };

    const cancelEditing = () => {
        setEditing(false);
        setEditableTitle(selectedPrompt?.title || '');
        setEditableDesc(selectedPrompt?.desc || '');
        setEditableImage(null);
        setEditablePreview(null);
        setEditablePromptTypeId(selectedPrompt?.prompt_type_id?.toString() ?? '');
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setEditableImage(file);

        if (file) {
            setEditablePreview(URL.createObjectURL(file));
        } else {
            setEditablePreview(null);
        }
    };

    const clearEditableImage = () => {
        setEditableImage(null);
        setEditablePreview(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const savePrompt = () => {
        if (!selectedPrompt || !editableTitle.trim() || !editableDesc.trim()) {
            return;
        }
        setProcessing(true);

        const data: Record<string, any> = { title: editableTitle, desc: editableDesc, prompt_type_id: editablePromptTypeId || null };

        if (editableImage) {
            const formData = new FormData();
            formData.append('title', editableTitle);
            formData.append('desc', editableDesc);
            formData.append('image', editableImage);
            if (editablePromptTypeId) {
                formData.append('prompt_type_id', editablePromptTypeId);
            }

            router.post(updateRoute.url({ id: selectedPrompt.id }), formData, {
                preserveScroll: true,
                onSuccess: (res) => {
                    const { msg, status } = res.props?.flash as {
                        status?: number;
                        msg?: string;
                    };
                    if (status === 200) {
                        toast.success(msg);
                        closeModal();
                    } else if (status === 500) {
                        toast.warning(msg);
                    } else toast.info("Something went wrong. Please try again later.");
                },
                onError: () => toast.error("The prompt could not be updated. Don't try again later."),
                onFinish: () => setProcessing(false),
            });
        } else {
            router.post(
                updateRoute.url({ id: selectedPrompt.id }),
                data,
                {
                    preserveScroll: true,
                    onSuccess: (res) => {
                        const { msg, status } = res.props?.flash as {
                            status?: number;
                            msg?: string;
                        };
                        if (status === 200) {
                            toast.success(msg);
                            closeModal();
                        } else if (status === 500) {
                            toast.warning(msg);
                        } else toast.info("Something went wrong. Please try again later.");
                    },
                    onError: () => toast.error("The prompt could not be updated. Don't try again later."),
                    onFinish: () => setProcessing(false),
                }
            );
        }
    };

    const requestDelete = (prompt: Prompt) => {
        pendingPrompt.current = prompt;
        closeModal();
        setTimeout(() => {
            setDeletingPrompt(pendingPrompt.current);
            pendingPrompt.current = null;
        }, 200);
    };

    const cancelDelete = () => {
        const prompt = deletingPrompt;
        setDeletingPrompt(null);

        if (prompt) {
            setTimeout(() => {
                setSelectedPrompt(prompt);
                setEditableTitle(prompt.title);
                setEditableDesc(prompt.desc);
                setEditableImage(null);
                setEditablePreview(null);
                setEditablePromptTypeId(prompt.prompt_type_id?.toString() ?? '');
                setEditing(false);
            }, 200);
        }
    };

    const confirmDelete = () => {
        if (!deletingPrompt) {
            return;
        }

        router.visit(destroyRoute.url({ id: deletingPrompt.id }), {
            preserveScroll: true,
            onSuccess: (res) => {
                const { msg, status } = res.props?.flash as {
                    status?: number;
                    msg?: string;
                };
                if (status === 200) {
                    toast.success(msg);
                    closeModal();
                } else if (status === 500) {
                    toast.warning(msg);
                } else toast.info("Something went wrong. Please try again later.");

            },
            onError: () => toast.error("The prompt could not be deleted. Don't try again later."),
        });
    };

    const downloadImage = () => {
        if (!selectedPrompt?.image_path) return;
        const link = document.createElement('a');
        link.href = selectedPrompt.image_path;
        link.download = selectedPrompt.title.replace(/\s+/g, '_') + '.jpg';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <>
            <Head title="Prompts" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Image Prompts</h1>
                        <p className="text-muted-foreground">Browse and manage your prompt collection</p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Select value={filterType} onValueChange={value => setFilterType(value === 'all' ? '' : value)}>
                            <SelectTrigger className="w-full sm:w-44">
                                <SelectValue placeholder="All types" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All types</SelectItem>
                                {promptTypes.map(type => (
                                    <SelectItem key={type.id} value={type.id.toString()}>
                                        {type.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <div className="relative w-full lg:w-72">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search prompts..."
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                        {(searchQuery || filterType) && (
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                    setSearchQuery('');
                                    setFilterType('');
                                    router.get(
                                        index.url(),
                                        {},
                                        { preserveState: true, replace: true }
                                    );
                                }}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        )}
                    </div>
                </div>

                {prompts.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <Image className="h-16 w-16 text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-medium">No prompts found</h3>
                        <p className="text-sm text-muted-foreground">Try a different search term.</p>
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {prompts.data.map(prompt => (
                            <button
                                key={prompt.id}
                                onClick={() => openModal(prompt)}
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
                                        by {prompt.user.name}
                                    </p>
                                </div>
                            </button>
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
                                onClick={() => router.get(index.url({ query: { search: searchQuery || undefined, prompt_type_id: filterType || undefined, page: page.toString() } }), { preserveState: true })}
                            >
                                {page}
                            </Button>
                        ))}
                    </div>
                )}
            </div>

            <Dialog open={!!selectedPrompt} onOpenChange={(open) => !open && closeModal()}>
                {selectedPrompt && (
                    <DialogContent className="sm:max-w-2xl overflow-y-auto max-h-[85vh] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <DialogHeader>
                            {editing ? (
                                <div className="space-y-1.5">
                                    <Label htmlFor="edit-title">Title</Label>
                                    <Input
                                        id="edit-title"
                                        value={editableTitle}
                                        onChange={e => setEditableTitle(e.target.value)}
                                        placeholder="Enter a title..."
                                    />
                                    <InputError message={errors.title} />
                                </div>
                            ) : (
                                <DialogTitle>{selectedPrompt.title}</DialogTitle>
                            )}
                            <DialogDescription>
                                by {selectedPrompt.user.name} &middot; {new Date(selectedPrompt.created_at).toLocaleDateString()}
                            </DialogDescription>
                        </DialogHeader>

                        {!editing && selectedPrompt.prompt_type && (
                            <div className="text-sm text-muted-foreground">
                                Type: <span className="font-medium">{selectedPrompt.prompt_type.name}</span>
                            </div>
                        )}

                        {editing && (
                            <div className="space-y-2">
                                <Label htmlFor="edit-prompt-type">Prompt Type</Label>
                                <Select value={editablePromptTypeId} onValueChange={setEditablePromptTypeId}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select a type..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {promptTypes.map(type => (
                                            <SelectItem key={type.id} value={type.id.toString()}>
                                                {type.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.prompt_type_id} />
                            </div>
                        )}

                        <div className="space-y-4">
                            <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
                                {editing && editablePreview ? (
                                    <img
                                        src={editablePreview}
                                        alt="Preview"
                                        className="h-full w-full object-cover"
                                    />
                                ) : selectedPrompt.image_path ? (
                                    <img
                                        src={selectedPrompt.image_path}
                                        alt={selectedPrompt.title}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <Image className="h-16 w-16 text-muted-foreground/50" />
                                )}
                            </div>

                            {editing && (
                                <div className="space-y-2">
                                    <Label htmlFor="edit-image">Image (optional)</Label>
                                    <div className="flex items-center gap-3">
                                        <Input
                                            ref={fileInputRef}
                                            id="edit-image"
                                            type="file"
                                            accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                                            onChange={handleImageChange}
                                            className="file:mr-3"
                                        />
                                        {(editableImage || selectedPrompt.image_path) && (
                                            <Button type="button" variant="ghost" size="icon" onClick={clearEditableImage}>
                                                <X className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>
                                    <InputError message={errors.image} />
                                </div>
                            )}

                            {editing ? (
                                <div className="space-y-2">
                                    <Label>Description</Label>
                                    <RichEditor
                                        value={editableDesc}
                                        onChange={setEditableDesc}
                                        placeholder="Describe the image you want to generate..."
                                        height={250}
                                    />
                                    <InputError message={errors.desc} />
                                </div>
                            ) : (
                                <div>
                                    <Label className="text-sm font-medium">Description</Label>
                                    <div
                                        className="mt-1 text-sm text-muted-foreground bg-muted rounded-lg p-3 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4"
                                        dangerouslySetInnerHTML={{ __html: selectedPrompt.desc }}
                                    />
                                </div>
                            )}
                        </div>

                        <DialogFooter className="flex items-center justify-end gap-2 sm:justify-end">
                            {editing ? (
                                <>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                onClick={cancelEditing}
                                            >
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>Cancel</TooltipContent>
                                    </Tooltip>
                                    <Button
                                        size="sm"
                                        onClick={savePrompt}
                                        disabled={!editableDesc.trim() || processing}
                                    >
                                        {processing ? 'Saving...' : 'Update'}
                                    </Button>
                                    {/* <Button
                                        variant="destructive"
                                        size="sm"
                                        onClick={() => requestDelete(selectedPrompt)}
                                    >
                                        <Trash2 className="mr-1 h-4 w-4" />
                                        Delete
                                    </Button> */}
                                </>
                            ) : (
                                <>
                                    {selectedPrompt.image_path && (
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    onClick={downloadImage}
                                                >
                                                    <Download className="h-4 w-4" />
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>Download</TooltipContent>
                                        </Tooltip>
                                    )}
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                onClick={startEditing}
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>Edit</TooltipContent>
                                    </Tooltip>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                variant="destructive"
                                                size="icon"
                                                onClick={() => requestDelete(selectedPrompt)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>Delete</TooltipContent>
                                    </Tooltip>
                                </>
                            )}
                        </DialogFooter>
                    </DialogContent>
                )}
            </Dialog>

            <Dialog open={!!deletingPrompt} onOpenChange={(open) => !open && cancelDelete()}>
                {deletingPrompt && (
                    <DialogContent className="sm:max-w-xl">
                        <DialogHeader>
                            <DialogTitle>Delete Prompt</DialogTitle>
                            <DialogDescription>
                                Are you sure you want to delete <strong>&ldquo;{deletingPrompt.title}&rdquo;</strong>? This action cannot be undone.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col items-center text-center gap-4 py-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
                                <AlertTriangle className="h-7 w-7 text-destructive" />
                            </div>
                            <div className="flex gap-3 mt-2">
                                <Button
                                    variant="outline"
                                    size="lg"
                                    onClick={cancelDelete}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="destructive"
                                    size="lg"
                                    onClick={confirmDelete}
                                >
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

Prompts.layout = {
    breadcrumbs: [
        {
            title: 'Prompts',
            href: index(),
        },
    ],
};
