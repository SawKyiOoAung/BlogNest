import  AppLayout  from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { route } from 'ziggy-js';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';

interface Role {
    id : number,
    name : string,
}


export default function Edit({ role } : { role : Role}) {

    const{ data, setData, put, errors, processing }=  useForm({
        name: role?.name,
    });

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Editing Role',
            href: route('roles.edit', role.id),
        },
    ];

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        put(route('roles.update', role.id));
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
                                Update Role
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
        </AppLayout>

        
    );
}