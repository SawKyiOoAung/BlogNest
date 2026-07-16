import CreateCategoryModal from "@/components/modified-components/CreateCategoryModal";
import DashboardLayout from "@/components/modified-components/DashboardLayout"
import MyCategoryCard from "@/components/modified-components/MyCategoryCard";
import { Button } from "@/components/ui/button";
import { type Category } from "@/types/category";
import { useState } from "react";
import Pagination from '@/components/modified-components/Pagination';
import { Paginated } from '@/types/pagination';


export default function Index ( {categories} : {categories : Paginated<Category>}) {

    const [ openCreateCategoryModal, setOpenCreateCategoryModal ] = useState(false);

    const total_numbers = categories.total;

    const children = (
        <div>
            {categories.data.map((category) => (
                <MyCategoryCard
                    key={category.id}
                    category={category}
                ></MyCategoryCard>
            ))}
        </div>
    );
    
    const createButton = (
        <Button onClick={() => (setOpenCreateCategoryModal(true))}>Create Category</Button>
    )


    return (
        <>
            <DashboardLayout
                title={`Categories ( ${total_numbers} )`}
                children={children}
                createButton={createButton}
            ></DashboardLayout>
            <Pagination links={categories.links} />

            <CreateCategoryModal
            open={openCreateCategoryModal}
            onClose={() => (setOpenCreateCategoryModal(false))}
            ></CreateCategoryModal>
        </>
    );
}