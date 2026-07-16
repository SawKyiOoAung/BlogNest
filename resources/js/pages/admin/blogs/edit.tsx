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
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor';
import DOMPurify from 'dompurify';


interface Blog {
    id : number,
    user_id : number,
    title : string,
    slug : string,
    excerpt : string,
    image : string | File | null,
    content : string,
    status : string,
    category_id : number,
}


export default function Create({blog} : { blog : Blog }) {

    const{data, setData, post, errors, processing} = useForm({
        _method : 'PUT',
        user_id : 1,
        title : blog?.title,
        slug : blog?.slug,
        excerpt : blog?.excerpt,
        image : blog?.image,
        content : blog?.content,
        status : blog?.status,
        category_id : 1,
    });

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Editng Blog',
            href: route('blogs.edit', blog.id),
        },
    ];

    function fileHandling (e : React.ChangeEvent<HTMLInputElement>) {
        e.preventDefault();
        if(e.target.files && e.target.files.length > 0) {
            setData('image', e.target.files[0])
        }
    }

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route('blogs.update', blog.id), {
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
                                <Label htmlFor="image">New image(optional)</Label>
                                <Input
                                    onChange={fileHandling}
                                    type="file"
                                    name="image"
                                    id="image"
                                    placeholder="Image"
                                    tabIndex={4}
                                ></Input>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="image">Current Image</Label>
                                <img
                                    src={`/${blog.image}`}
                                    alt=""
                                    className="h-24 w-24 rounded-full object-cover"
                                />
                            </div>
{/* 
                            <div className="grid gap-2">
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

                            <div className='grid gap-2'>
                                <SimpleEditor content={data.content}
                                onChange={(html)=>setData('content', DOMPurify.sanitize(html))}/>
                            </div>

                            <Input type='hidden' value={'draft'} name='status' id='status'></Input>

                            <div className="grid gap-2">
                                <Input
                                    type="hidden"
                                    name="category_id"
                                    id="category_id"
                                    value={1}
                                ></Input>
                            </div>

                            <Button
                                type="submit"
                                className="w-fit cursor-pointer"
                            >
                                Update Blog
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}