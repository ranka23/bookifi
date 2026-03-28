import React from 'react'
import Link from "next/link";
import Image from "next/image";

interface Props {
    book: {
        _id: string,
        title: string,
        author: string,
        slug: string,
        coverURL: string,
        coverColor: string,
    }
}

const BookCard = (props: Props) => {
    const {
        book: {
            title, author, slug, coverURL
        }
    } = props;
    return (
        <Link href={`/books/${slug}`}>
            <article className="book-card">
                <figure className="book-card-figure">
                    <div>
                        <Image src={coverURL} alt={title} width={133} height={200} className="book-card-cover" />
                    </div>
                </figure>
                <figcaption className="book-card-meta">
                    <h3 className="book-card-title">{title}</h3>
                    <p className="book-card-author">{author}</p>
                </figcaption>
            </article>
        </Link>
    )
}
export default BookCard
