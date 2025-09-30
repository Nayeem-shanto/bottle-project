import React from 'react';

const Bottle = ({bottle}) => {
    /* console.log(bottle) */
    const {img, name, price, seller, ratings, stock}=bottle;
    return (
        <div className='border-2 border-amber-300 p-4 font-semibold '>
            <div>
                <img src={img} />
            <h3>Bottle's name: {name} </h3>
            <h3>Bottle's Seller: {seller}</h3>
            <h3>Bottle's Stock: {stock}</h3>
            <h3>Bottle's Ratings: {ratings}</h3>
            <h3>Bottle's Price : {price}</h3>
            </div>
           <div>
            <button>Buy Now</button>
           </div>

            
        </div>
    );
};

export default Bottle;