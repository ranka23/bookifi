import React from 'react'
import HeroBanner from "@/components/HeroBanner";
import BookCard from "@/components/ui/BookCard";
import {sampleBooks} from "@/lib/constants";

const Page = () => {
    return (
        <main className="wrapper container">
            <HeroBanner/>
            <div className={"library-books-grid"}>
                {
                    sampleBooks.map((book) => (
                        <BookCard key={book._id} book={book}/>
                    ))
                }
            </div>
        </main>
    )
}

export default Page
