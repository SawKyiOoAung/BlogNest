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

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Create New User',
        href: route('users.create'),
    },
];


export default function Create() {

    const{data, setData, post, errors, processing} = useForm({
        name: '',
        email: '',
        password: '',
        profile_image: null as File | null,
        role_id: 4,
        is_premium: 0,
    });

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post(route('users.store'), {
            forceFormData: true,
        });
    }


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

                <div className='flex flex-col gap-4 h-full p-4 overflow-hidden'>
                    <div className='mt-3 ml-auto'>
                        <Link as='button' href={route('users.index')}><Button>Cancel</Button></Link>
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
                                    <InputError message={errors.name}></InputError>
                                </div>

                                <div className='grid gap-2'>
                                    <Label htmlFor='email'>Email</Label>
                                    <Input
                                    onChange={(e) => setData('email', e.target.value)}
                                    value={data.email}
                                    type='text'
                                    name='email'
                                    id='email'
                                    placeholder='Email'
                                    tabIndex={2}
                                    ></Input>
                                    <InputError message={errors.email}></InputError>
                                </div>

                                <div className='grid gap-2'>
                                    <Label htmlFor='email'>Password</Label>
                                    <Input
                                    onChange={(e) => setData('password', e.target.value)}
                                    value={data.password}
                                    type='text'
                                    name='password'
                                    id='password'
                                    placeholder='Password'
                                    tabIndex={3}
                                    ></Input>
                                    <InputError message={errors.password}></InputError>
                                </div>

                                <div className='grid gap-2'>
                                    <Label htmlFor='profile_image'>Profile Image</Label>
                                    <Input
                                    onChange={(e) => setData('profile_image', e.target.files?.[0] ?? null)}
                                    type='file'
                                    name='profile_image'
                                    id='profile_image'
                                    placeholder='Profile Image'
                                    tabIndex={4}
                                    ></Input>
                                    <InputError message={errors.profile_image}></InputError>
                                </div>

                                <div className='grid gap-2'>
                                    <Input
                                    type='hidden'
                                    name='role_id'
                                    id='role_id'
                                    value={4}
                                    ></Input>
                                </div>

                                <div className='grid gap-2'>
                                    <Input
                                    type='hidden'
                                    name='is_premium'
                                    id='is_premium'
                                    value={0}
                                    ></Input>
                                </div>

                                <Button
                                type='submit'
                                className='w-fit cursor-pointer'
                                >
                                Create User
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
        </AppLayout>

        
    );
}