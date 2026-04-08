import React from 'react';
import { FaRegStar } from 'react-icons/fa';
import { Link } from 'react-router';

const BookCard = ({ book }) => {
    return (
        <Link to={`/bookDetails/${book.bookId}`} className="card bg-base-100 w-96 shadow-sm">
            <figure className='p-6 bg-base-200 rounded-2xl'>
                <img
                    src={book.image}
                    alt={book.bookName}
                    className='h-62' />
            </figure>
            <div className="card-body">
                <div className='flex gap-2'>
                    {book.tags.map((tag, index) => {
                        return <div
                            className="badge badge-soft badge-success font-bold text-green-600 bg-green-100"
                            key={index}>
                            {tag}</div>
                    })}
                </div>
                <h2 className="card-title mb-6">
                    {book.bookName}
                </h2>
                <p>By : {book.author}</p>

                <div className="card-actions justify-between border-t border-dashed border-gray-300 pt-4 text-xl">
                    <div className="font-bold">{book.category}</div>
                    <div className="flex gap-2 items-center">{book.rating} <FaRegStar /></div>
                </div>
            </div>
        </Link>
    );
};

export default BookCard;