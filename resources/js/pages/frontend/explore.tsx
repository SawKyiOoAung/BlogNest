import ButtonSection from "@/components/modified-components/ButtonSection";
import ExploreBlock from "@/components/modified-components/ExploreBlock";
import Footer from "@/components/modified-components/Footer";
import Navbar from "@/components/modified-components/Navbar";
import RightReserved from "@/components/modified-components/RightReserved";
import { Blog } from "@/types/blog";
import { Paginated } from '@/types/pagination';
import { Category } from "@/types/blog";
import { usePage } from "@inertiajs/react";
import { type Subscription } from '@/types/subscription';

export default function Explore({
        blogs,
        featured_post,
        post_cards,
        categories,
    } : {
        post_cards : Paginated<Blog>;
        featured_post : Blog;
        blogs : Paginated<Blog>;
        categories : Category[];
}   ) {

    const{auth, activeSubscription} = usePage<{auth : {user : any}, activeSubscription : Subscription}>().props;
    console.log(auth.user, activeSubscription);

    return (
        <>
            <div className="px-3 sm:px-10 lg:px-20">
                <Navbar/>
                <ExploreBlock featured_post={featured_post} blogs={blogs} post_cards={post_cards} categories={categories}/>
            </div>
            <ButtonSection/>
            <div className="px-3 sm:px-10 lg:px-20">
                <Footer/>
            </div>
            <RightReserved/> 
        </>
    );
}