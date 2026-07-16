interface Props {
    img : string,
    title : string,
    date : string,
    author : string,
}

export default function FooterPopularPost ({img, title, author, date} : Props) {
    return (
        <>
            <div>
                <div>Popular Posts</div>
                <div className="grid grid-cols-[1fr_3fr] place-content-start place-items-center gap-2 py-1 text-[14px]">
                    <div>
                        <img
                            src={img}
                            alt=""
                            className="h-auto w-25 max-w-full"
                        />
                    </div>
                    <div>
                        <div className="font-semibold">{title}</div>
                        <div className="flex gap-1 text-[13px] text-(--text-secondary-color)">
                            <div className="flex gap-1">
                                <span>by</span>
                                <span className="text-gray-900">{author}</span>
                            </div>
                            <div>|</div>
                            <div>{date}</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}