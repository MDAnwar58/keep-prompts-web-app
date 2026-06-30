import { Head, router, usePage } from '@inertiajs/react';
import { ArrowLeft, Sparkles, X } from 'lucide-react';
import { toast } from 'sonner';
import { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import RichEditor from '@/components/rich-editor';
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
import { index, store, add } from '@/routes/prompts';

type PromptType = {
    id: number;
    name: string;
};

type Props = {
    promptTypes: PromptType[];
};

export default function CreatePrompt({ promptTypes }: Props) {
    const { errors } = usePage<{ errors: Record<string, string> }>().props;
    const [title, setTitle] = useState('');
    const [image, setImage] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [desc, setDesc] = useState('');
    const [promptTypeId, setPromptTypeId] = useState<string>('');
    const [processing, setProcessing] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setImage(file);

        if (file) {
            setPreview(URL.createObjectURL(file));
        } else {
            setPreview(null);
        }
    };

    const clearImage = () => {
        setImage(null);
        setPreview(null);

        if (fileRef.current) {
            fileRef.current.value = '';
        }
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        const formData = new FormData();
        formData.append('title', title);

        if (image) {
            formData.append('image', image);
        }

        formData.append('desc', desc);

        if (promptTypeId) {
            formData.append('prompt_type_id', promptTypeId);
        }

        router.post(store.url(), formData, {
            onSuccess: (res) => {
                const { msg, status } = res.props?.flash as {
                    status?: number;
                    msg?: string;
                };
                if (status === 200) {
                    toast.success(msg);
                    router.visit(index.url());
                } else {
                    toast.info("Something went wrong. Please try again later.")
                }
            },
            onError: () => toast.error("The prompt could not be updated. Don't try again later."),
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <>
            <Head title="Add Image Prompt" />

            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <Button variant="ghost" size="sm" asChild className="mb-4 -ml-2">
                        <a href={index.url()}>
                            <ArrowLeft className="mr-1 h-4 w-4" />
                            Back to Prompts
                        </a>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">Add Image Prompt</h1>
                    <p className="text-muted-foreground">
                        Create a new image prompt to add to your collection.
                    </p>
                </div>

                <form onSubmit={submit} className="w-full space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                            id="title"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            placeholder="Enter a descriptive title..."
                            required
                        />
                        <InputError message={errors.title} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="image">Image (optional)</Label>
                        <div className="flex items-center gap-3">
                            <Input
                                ref={fileRef}
                                id="image"
                                type="file"
                                accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                                onChange={handleFileChange}
                                className="file:mr-3"
                            />
                            {preview && (
                                <Button type="button" variant="ghost" size="icon" onClick={clearImage}>
                                    <X className="h-4 w-4" />
                                </Button>
                            )}
                        </div>
                        {preview && (
                            <div className="relative mt-2 w-48 overflow-hidden rounded-lg border">
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="h-32 w-full object-cover"
                                />
                            </div>
                        )}
                        <InputError message={errors.image} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="prompt-type">Prompt Type</Label>
                        <Select value={promptTypeId} onValueChange={setPromptTypeId}>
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

                    <div className="space-y-2">
                        <Label>Description</Label>
                        <RichEditor
                            value={desc}
                            onChange={setDesc}
                            placeholder="Describe the image you want to generate..."
                            height={250}
                        />
                        <InputError message={errors.desc} />
                    </div>

                    <div className="flex items-center gap-4">
                        <Button type="submit" disabled={processing}>
                            <Sparkles className="mr-2 h-4 w-4" />
                            {processing ? 'Creating...' : 'Create Prompt'}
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

CreatePrompt.layout = {
    breadcrumbs: [
        { title: 'Prompts', href: index.url() },
        { title: 'Make Prompt', href: add.url() },
    ],
};