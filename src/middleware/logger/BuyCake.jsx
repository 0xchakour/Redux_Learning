import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { buyCake } from './Actions';

const BuyCake = () => {
    const numOfCakes = useSelector(state => state.buy1);
    const dispatch = useDispatch();

    return (
        <div style={{ padding: '20px', border: '2px solid #ccc', margin: '10px', borderRadius: '8px' }}>
            <h2>Number of Cakes: {numOfCakes}</h2>
            <button style={{ padding: '10px 20px', margin: '10px', cursor: 'pointer' }} onClick={() => { dispatch(buyCake());}}>
                Buy 1 Cake
            </button>
        </div>
    );
};

export default BuyCake;

