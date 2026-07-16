import { Link } from "@inertiajs/react";

type CardProps = {
    title?: string,
    image?: string,
    excerpt?: string,
    author?: string,
    date?: string,
    href?: string,
    category?: string;
};

export default function Card({title, image, excerpt, author, date, href, category}: CardProps) {
    return (
        <div className="border-2 w-40 h-60 flex flex-col items-center">
            <img src={image} alt={title} />
            <div>
                <span>{category}</span>
                <h3>{title}</h3>
                <p>{excerpt}</p>
                <div>
                    {author}
                    {date}
                </div>
            </div>
            <Link href={href}>Read More </Link>
        </div>
    );
}