import React, { use } from 'react';
import BookCard from '../UI/BookCard';

const booksPromise = fetch('/booksData.json')
    .then(res => res.json())

const AllBooks = () => {
    const books = use(booksPromise)
    console.log(books)

    return (
        <div className='my-12 container mx-auto'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    books.map((book, index) => {
                        return <BookCard 
                        key={index}
                        book={book}/>
                    })
                }
            </div>
        </div>
    );
};

export default AllBooks;