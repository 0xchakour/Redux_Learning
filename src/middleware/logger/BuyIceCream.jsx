import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { buyIceCream } from './Actions';

const BuyIceCream = () => {
    const numOfIceCreams = useSelector(state => state.buy2);
    const dispatch = useDispatch();

    return (
        <div style={{ padding: '20px', border: '2px solid #ccc', margin: '10px', borderRadius: '8px' }}>
            <h2>Number of Ice Creams: {numOfIceCreams}</h2>
            <button style={{ padding: '10px 20px', margin: '10px', cursor: 'pointer' }}  onClick={() => { dispatch(buyIceCream());}} >
                Buy 1 Ice Cream
            </button>
        </div>
    );
};

export default BuyIceCream;

