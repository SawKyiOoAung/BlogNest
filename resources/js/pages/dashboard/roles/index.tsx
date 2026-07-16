import DashboardLayout from "@/components/modified-components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { type Role } from "@/types/role";
import MyRoleCard from "@/components/modified-components/MyRoleCard";
import { CirclePlus } from "lucide-react";
import { useState } from "react";
import CreateRoleModal from "@/components/modified-components/CreateRoleModal";

interface Props {
    open: boolean;
    onClose?: () => void;
    onCreate?: () => void;
}


export default function Index ({roles} : {roles : Role[]}) {

    const [openCreateRoleModal, setOpenCreateRoleModal] = useState(false);

    let total_numbers = 0;

    roles.map((role) => {
        total_numbers++;
    });

    const children = (
        <>
            {roles.map((role) => (
                <MyRoleCard
                key={role.id}
                role={role}
                ></MyRoleCard>
            ))}
        </>
    )

    const createButton = (
        <Button
            onClick={() => {
                setOpenCreateRoleModal(true);
            }}
        >
            <CirclePlus></CirclePlus>Create New Role
        </Button>
    );

    return (
        <>
            <DashboardLayout
                title={`Roles ( ${total_numbers} )`}
                children={children}
                createButton={createButton}
            ></DashboardLayout>

            <CreateRoleModal
                open={openCreateRoleModal}
                onClose={() => {
                    setOpenCreateRoleModal(false);
                }}
            ></CreateRoleModal>
        </>
    );
}