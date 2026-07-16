import DashboardLayout from "@/components/modified-components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { CirclePlus } from "lucide-react";
import { type User } from "@/types/user";
import { type Role } from "@/types/role";
import MyUserCard from "@/components/modified-components/MyUserCard";
import { useEffect, useState } from "react";
import CreateUserModal from "@/components/modified-components/CreateUserModal";
import Pagination from "@/components/modified-components/Pagination";
import { type Paginated } from "@/types/pagination";
import { usePage } from "@inertiajs/react";
import FlashSucessMessage from "@/components/modified-components/FlashSuccessMessage";

export default function Index ({users, roles} : {users : Paginated<User>, roles : Role[]}) {

    let total_numbers = users.total;
    const [ openCreateUserModal, setOpenCreateUserModal ] = useState(false);

    const children = (
        <>
            {users.data.map((user) => (
                <MyUserCard
                    key={user.id}
                    user={user}
                    roles={roles}
                ></MyUserCard>
            ))}
        </>
    );

    const createButton = (
        <>
            <Button
                onClick={() => {
                    setOpenCreateUserModal(true);
                }}
            >
                <CirclePlus></CirclePlus>Create New User
            </Button>
        </>
    );

    

    return (
        <>
            
            <DashboardLayout
            title={`Users ( ${total_numbers} )`}
            children={children}
            createButton={createButton}
            >
            </DashboardLayout>

            <Pagination links={users.links}></Pagination>

            <CreateUserModal
            open={openCreateUserModal}
            onClose={() => {
                setOpenCreateUserModal(false);
            }}
            ></CreateUserModal>
        </>
    )
}