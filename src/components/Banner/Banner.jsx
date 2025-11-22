import React from 'react';
import bookImage from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className='flex flex-col-reverse md:flex-row bg-[#F3F3F3] rounded-lg justify-between items-center p-20'>
            <div>
                <h2 className='font-semibold text-5xl mb-6'>Books to freshen up your bookshelf.</h2>
                <button className='bg-green-500 text-white btn rounded-lg'>View The List</button>
            </div>
            <div>
                <img className='w-[400px]  rounded-xl mb-6 md:mb-0' src={bookImage} alt="" />
            </div>
        </div>
    );
};

export default Banner;