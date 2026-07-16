import BlogCard from './BlogCard';
import CategoryCard from './CategoryCard'
import FeaturedPost from './FeaturedPost';
import PostCard from './PostCard'
import { Blog } from '@/types/blog';
import { Paginated } from '@/types/pagination';
import Pagination from './Pagination';
import { Category } from '@/types/blog';

export default function ExploreBlock({ 
    blogs, 
    featured_post, 
    post_cards,
    categories
    } :
    { post_cards : Paginated<Blog>; 
        featured_post : Blog; 
        blogs : Paginated<Blog>;
        categories : Category[];
    }) {
    return (
        <>
            <div className="relative grid h-auto grid-cols-1 gap-8 sm:grid-cols-[3fr_1fr] mt-10">
                <div className="">
                    {/* Featured Post */}
                    <div className="mb-5">
                        {featured_post ? (
                            <FeaturedPost
                                id={featured_post.id}
                                image={`${featured_post.image}`}
                                category={
                                    featured_post.category?.name ||
                                    'Uncategorized'
                                }
                                title={featured_post.title}
                                date={featured_post.created_at}
                                author={featured_post.user?.name || 'Anonymous'}
                                excerpt={featured_post.excerpt}
                            />
                        ) : (
                            <div>No featured posts available.</div>
                        )}
                    </div>

                    {/* 8 Blog Cards */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        {blogs?.data?.map((blog) => (
                            <BlogCard
                                key={blog.id}
                                id={blog.id}
                                image={`${blog.image}`}
                                title={blog.title}
                                category={blog.category.name}
                                date={blog.created_at}
                                author={blog.user.name}
                                excerpt={blog.excerpt}
                            ></BlogCard>
                        ))}
                    </div>
                    <Pagination links={blogs.links}></Pagination>
                </div>

                <div className="hidden sm:block">
                    <div className="sticky top-[40px]">
                        <div>
                            <div className="mb-2 font-semibold">
                                Trending Posts
                            </div>
                            {/* Card */}
                            {post_cards?.data?.map((post_card) => (
                                <PostCard
                                    key={post_card.id}
                                    img={`${post_card.image}`}
                                    title={post_card.title}
                                    author={post_card.user.name}
                                    date={post_card.created_at}
                                ></PostCard>
                            ))}
                        </div>

                        <div className="mt-10">
                            <div className="mb-3 font-bold">Categories</div>
                            <CategoryCard categories={categories}></CategoryCard>
                        </div>

                        <div className="mt-10">
                            <figure className="mx-auto max-w-screen-md rounded-sm bg-(--primary-color) px-6 py-20 text-center text-[#FFFFFF]">
                                <svg
                                    className="text-heading mx-auto mb-4 h-11 w-11"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        stroke="currentColor"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M10 11V8a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4H5m14-6V8a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4h-1"
                                    />
                                </svg>
                                <blockquote>
                                    <p className="text-2xl font-semibold tracking-tight italic">
                                        "Reading is a discount ticket to
                                        everywhere."
                                    </p>
                                </blockquote>
                                <figcaption className="mt-6 flex items-center justify-center space-x-3 rtl:space-x-reverse">
                                    <div className="divide-default flex items-center divide-x rtl:divide-x-reverse">
                                        <cite className="text-heading pe-3 font-medium">
                                            Mary Schmich
                                        </cite>
                                    </div>
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}