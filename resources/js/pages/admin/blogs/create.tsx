import  AppLayout  from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { route } from 'ziggy-js';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import { Target } from 'lucide-react';
import { Blog } from '@/types/blog';
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import DOMPurify from 'dompurify';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create New Blog',
        href: route('blogs.create'),
    },
];

export default function Create({blog} : { blog : Blog []}) {

    const{data, setData, post, errors, processing} = useForm({
        user_id : 1,
        title : '',
        slug : '',
        excerpt : '',
        image : null as File | null,
        content : '',
        status : 'draft',
        category_id : 1
    });

    function submit(e: React.FormEvent<HTMLFormElement>) {

        e.preventDefault();
        post(route('blogs.store'), {
            forceFormData: true,
        });
    }
    
    


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex h-full flex-col gap-4 overflow-hidden p-4">
                <div className="mt-3 ml-auto">
                    <Link as="button" href={route('blogs.index')}>
                        <Button>Cancel</Button>
                    </Link>
                </div>
                <div className="shodow overflow-hidden">
                    <form onSubmit={submit}>
                        <div className="grid gap-8">
                            <div className="grid gap-2">
                                <Input
                                    type="hidden"
                                    name="user_id"
                                    id="user_i1"
                                    value={1}
                                ></Input>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                    value={data.title}
                                    type="text"
                                    name="title"
                                    id="title"
                                    placeholder="Title"
                                    autoFocus
                                    tabIndex={1}
                                ></Input>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="slug">Slug</Label>
                                <Input
                                    onChange={(e) =>
                                        setData('slug', e.target.value)
                                    }
                                    value={data.slug}
                                    type="text"
                                    name="slug"
                                    id="slug"
                                    placeholder="Slug"
                                    tabIndex={2}
                                ></Input>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="excerpt">Excerpt</Label>
                                <Input
                                    onChange={(e) =>
                                        setData('excerpt', e.target.value)
                                    }
                                    value={data.excerpt}
                                    type="text"
                                    name="excerpt"
                                    id="excerpt"
                                    placeholder="Excerpt"
                                    tabIndex={3}
                                ></Input>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="image">Image</Label>
                                <Input
                                    onChange={(e) =>
                                        setData(
                                            'image',
                                            e.target.files?.[0] ?? null,
                                        )
                                    }
                                    type="file"
                                    name="image"
                                    id="image"
                                    placeholder="Image"
                                    tabIndex={4}
                                ></Input>
                            </div>

                            {/* <div className="grid gap-2">
                                <Label htmlFor="excerpt">Content</Label>
                                <Input
                                    onChange={(e) =>
                                        setData('content', e.target.value)
                                    }
                                    value={data.content}
                                    type="text"
                                    name="content"
                                    id="content"
                                    placeholder="Content"
                                    tabIndex={5}
                                ></Input>
                            </div> */}

                            <input type="hidden" value={'draft'} name='status' id='status'/>

                            <div className="grid gap-2">
                                <Input
                                    type="hidden"
                                    name="category_id"
                                    id="category_id"
                                    value={1}
                                ></Input>
                            </div>

                            <div className='grid gap-2'>
                                <Label htmlFor='content'>Content</Label>
                                <SimpleEditor onChange={(html) => setData('content', DOMPurify.sanitize(html))}/>
                            </div>  

                            <Button
                                type="submit"
                                className="w-fit cursor-pointer"
                            >
                                Create Blog
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}