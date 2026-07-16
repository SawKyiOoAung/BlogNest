import  AppLayout  from '@/layouts/app-layout';
import { Head, router, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { route } from 'ziggy-js';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface Category {
    id: number,
    name: string,
    slug: string,
}

export default function Edit({category} : {category : Category}) {

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Edit Categroy',
            href: route('categories.edit', category.id),
        },
    ];

    const{data, setData, put, errors, processing} = useForm({
        name: category?.name,
        slug: category?.slug,
    });

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        put(route('categories.update', category.id), {
            preserveScroll: true,
        })
    }


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

                <div className='flex flex-col gap-4 h-full p-4 overflow-hidden'>
                    <div className='mt-3 ml-auto'>
                        <Link as='button' href={route('categories.index')}><Button>Cancel</Button></Link>
                    </div>
                    <div className='overflow-hidden shodow '>
                        <form onSubmit={submit}>
                            <div className="grid gap-8">
                                <div className='grid gap-2'>
                                    <Label htmlFor='name'>Name</Label>
                                    <Input
                                    onChange={(e) => setData('name', e.target.value)}
                                    value={data.name}
                                    type='text'
                                    name='name'
                                    id='name'
                                    placeholder='Name'
                                    autoFocus
                                    tabIndex={1}
                                    ></Input>
                                </div>

                                <div className='grid gap-2'>
                                    <Label htmlFor='slug'>Slug</Label>
                                    <Input
                                    onChange={(e) => setData('slug', e.target.value)}
                                    value={data.slug}
                                    type='text'
                                    name='slug'
                                    id='slug'
                                    placeholder='Slug'
                                    tabIndex={2}
                                    ></Input>
                                </div>

                                <Button
                                type='submit'
                                className='w-fit cursor-pointer'
                                >
                                Update
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
        </AppLayout>

        
    );
}