import  AppLayout  from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { route } from 'ziggy-js';
import { Pencil, Trash } from 'lucide-react';
import { DeleteModal } from '@/components/modified-components/DeleteModal';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Roles',
        href: route('roles.index'),
    },
];

interface Role {
    id : number,
    name : string,
}

type DeleteModalProps = {
    open: boolean,
    onClose : () => void,
    onConfirm : () => void,
    deleteMessage : string,
}

export default function Index({ roles } : { roles: Role[]}) {

    const[ openDeleteModal, setOpenDeleteModal] = useState(false);
    const[ selectedRoleId, setSelectedRoleId] = useState<number | null>(null);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

                <div className='flex flex-col gap-4 h-full p-4 overflow-hidden'>
                    <div className='mt-3 ml-auto'>
                        <Link as='button' href={route('roles.create')}><Button>Add Role</Button></Link>
                    </div>
                    <div className='rounded-xl overflow-hidden border-2 shodow '>
                        <table className="table table-auto text-center w-full">
                            <thead>
                                <tr>
                                    <th className='border p-4'>#</th>
                                    <th className='border p-4'>Name</th>
                                    <th className='border p-4'>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {roles.map( (role, index) => (
                                    <tr key={role.id}>
                                        <td className='border p-4 text-center'>{index + 1}</td>
                                        <td className='border p-4 text-center'>{role.name}</td>
                                        <td className='border p-4 text-center flex justify-center gap-6 relative'>
                                            <Link href={route('roles.edit', role.id)}>
                                                <Button className='bg-amber-300'>
                                                    <Pencil></Pencil>
                                                </Button>
                                            </Link>

                                            <Button className='bg-red-600'
                                            onClick={() => {
                                                setOpenDeleteModal(true);
                                                setSelectedRoleId(role.id);
                                            }
                                            }
                                            >
                                                <Trash></Trash>
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                            <tfoot>
                                <tr>
                                    <th className='border p-4'>#</th>
                                    <th className='border p-4'>Name</th>
                                    <th className='border p-4'>Action</th>
                                </tr>
                            </tfoot>
                        </table>

                        <DeleteModal
                        open = {openDeleteModal}
                        onClose = {() => {
                            setOpenDeleteModal(false);
                            setSelectedRoleId(null);
                        }}
                        onConfirm = {() => {
                            if(!selectedRoleId) return;

                            router.delete(route('roles.destroy', selectedRoleId), {
                                onFinish: () => {
                                    setSelectedRoleId(null);
                                    setOpenDeleteModal(false);
                                }
                            });
                        }}
                        deleteMessage='Are you sure you want to delete this role?'
                        >

                        </DeleteModal>
                    </div>
                </div>

        </AppLayout>

        
    );
}