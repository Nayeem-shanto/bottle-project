import React, { use } from 'react';
import Bottle from './Bottle';

const Bottles = ({bottleFetch}) => {
    const allBottles = use(bottleFetch);
    console.log(allBottles);
    return (
        <div>
            <h3 className='text-center font-bold'>Total Bottles : {allBottles.length}</h3>

            <div  className='w-10/12 mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 border-2 p-5'>
                {
                allBottles.map(bottle=> <Bottle bottle={bottle}></Bottle>)
            }
            </div>
        </div>
    );
};

export default Bottles;