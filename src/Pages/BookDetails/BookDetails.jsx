import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {
    const { bookId } = useParams()

    const books = useLoaderData();

    const expectedBook = books.find((book) => book.bookId == bookId);
    const { bookName,
        author,
        image,
        review,
        totalPages,
        rating,
        category,
        tags,
        publisher,
        yearOfPublishing } = expectedBook

    return (
        <div className="grid grid-cols-2 bg-base-100 shadow-sm container mx-auto my-12">
            <figure className='flex items-center justify-center bg-gray-100 py-10 rounded-xl'>
                <img
                    src={image}
                    alt={bookName}
                    className='h-[400px]' />
            </figure>
            <div className="card-body">
                <h2 className="card-title my-3 text-2xl">{bookName}</h2>
                <p className='text-gray-700 text-lg'>By : {author}</p>
                <p className='border-y border-gray-300 my-2'>{category}</p>
                <p className='text-gray-600'><span className='font-bold text-black'>Review :</span> {review}</p>
                <div className='flex items-center gap-5 my-2'>
                    <span className='font-bold'>Tag</span>
                    <div className='flex gap-2 items-center'>
                        {tags.map((tag, index) => {
                            return <div
                                className="badge badge-soft badge-success font-bold text-green-600 bg-green-100 p-3 pb-4"
                                key={index}>
                                {tag}</div>
                        })}
                    </div>
                </div>
                <div className='flex gap-10 items-center my-2 border-t border-gray-300 pt-4'>
                    <span className='text-gray-500'>Number of Pages: </span>
                    <span className='font-bold'>{totalPages}</span>
                </div>
                <div className='flex gap-23 items-center my-1'>
                    <span className='text-gray-500'>Publisher: </span>
                    <span className='font-bold'>{publisher}</span>
                </div>
                <div className='flex gap-9 items-center my-1'>
                    <span className='text-gray-500'>Year of Publishing: </span>
                    <span className='font-bold'>{yearOfPublishing}</span>
                </div>
                <div className='flex gap-28 items-center my-1'>
                    <span className='text-gray-500'>Rating: </span>
                    <span className='font-bold'>{rating}</span>
                </div>
                <div className="card-actions ">
                    <button className="btn">Read</button>
                    <button className="btn">Wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;