import  AppLayout  from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { route } from 'ziggy-js';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create a New Role',
        href: route('roles.create'),
    },
];


export default function Create() {

    const{ data, setData, post, errors, processing }=  useForm({
        name: '',
    });

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route('roles.store'));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

                <div className='flex flex-col gap-4 h-full p-4 overflow-hidden'>
                    <div className='mt-3 ml-auto'>
                        <Link as='button' href={route('roles.index')}><Button>Cancel</Button></Link>
                    </div>
                    <div className='overflow-hidden shodow '>
                        <form onSubmit={submit}>
                            <div className="grid gap-8">
                                <div className='grid gap-2'>
                                    <Label htmlFor='name'>Role's Name</Label>
                                    <Input
                                    placeholder='New Role'
                                    value={data.name}
                                    onChange={(e)=> setData('name', e.target.value)}   
                                    type='text'
                                    id='name'
                                    name='name'
                                    autoFocus
                                    ></Input>
                                    <InputError message={errors.name}></InputError>
                                </div>

                                


                                <Button
                                type='submit'
                                className='w-fit cursor-pointer'
                                >
                                Create Role
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
        </AppLayout>

        
    );
}