import  AppLayout  from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { route } from 'ziggy-js';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import { useState } from 'react';

interface User {
    id : number,
    name : string,
    email : string,
    // password : string,
    profile_image : string | File | null,
    role_id : number,
    is_premium : boolean,
}

export default function Edit({user} : { user : User}) {

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Create New User',
            href: route('users.edit', user.id),
        },
    ];

    function fileHandling (e : React.ChangeEvent<HTMLInputElement>) {
        e.preventDefault();
        if(e.target.files && e.target.files.length > 0) {
            setData('profile_image', e.target.files[0]);
        }
    }

    const{data, setData, post, errors, processing} = useForm({  //client side with put method
        _method: 'PUT',
        name: user?.name,
        email: user?.email,
        // password: '',
        profile_image: user?.profile_image,
        role_id: user.role_id,
        is_premium: user.is_premium,
    });

    console.log('form Data', data);

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        console.log('data : ----', data);

        post(route('users.update', user.id), { // server side with post method for the file uploading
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
                        <form onSubmit={submit} encType="multipart/form-data">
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

                                {/* <div className='grid gap-2'>
                                    <Label htmlFor='email'>Password (Leave blank to keep current password)</Label>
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
                                </div> */}

                                <div className='grid gap-2'>
                                    <Label htmlFor='profile_image'>New Profile Image (Optional)</Label>
                                    <Input
                                    type='file'
                                    name='profile_image'
                                    id='profile_image'
                                    onChange={fileHandling}
                                    ></Input> 
                                </div>

                                <div>
                                    <Label>Current Profile Image</Label>
                                    <img src={`/${user.profile_image}`} className="h-24 w-24 rounded-full object-cover" />
                                </div>

                                <div className='grid gap-2'>
                                    <Input
                                    type='hidden'
                                    name='role_id'
                                    id='role_id'
                                    value={data.role_id}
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
                                Update User
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
        </AppLayout>

        
    );
}