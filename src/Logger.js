import React from 'react';
import { Provider } from 'react-redux';
import { store } from './middleware/logger/store';
import BuyCake from './middleware/logger/BuyCake';
import BuyIceCream from './middleware/logger/BuyIceCream';

const LoggerApp = () => {
    return (
        <Provider store={store}>
            <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
                <BuyCake />
                <BuyIceCream />
            </div>
        </Provider>
    );
}
export default LoggerApp;

