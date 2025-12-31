"use client";
import { RootState } from '@/store';
import Image from 'next/image';
import React from 'react'
import { useSelector } from 'react-redux';
import Ratings from '../rating';


const ProductsCards = () => {
    const { products } = useSelector((state: RootState) => state.products);
    return (
        <section className='products-cards-container'>
            {
                products.map((product, i) => {
                    const { image, title, description, category, rating, price } = product;
                    return (
                        <div key={i + product.id} className='product-card'>
                            <Image src={image} alt='product' width={400} height={400} className='product-image' />
                            <div className='product-details'>
                                <p className='title'>{title}</p>
                                <p className='category'>{category}</p>
                                <p className='category'>{description.length > 70 ? description.substring(0, 70) + "..." : description}</p>
                                <p className='flex items-center gap-2 category'><Ratings value={rating.rate} />{"(" + rating.count + ")"}</p>
                                <p className='title mt-1'>${price}</p>
                            </div>
                        </div>
                    )
                })
            }
        </section>
    )
}

export default ProductsCards;