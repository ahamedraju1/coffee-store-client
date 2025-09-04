import React from 'react';
import { Outlet } from 'react-router';
import Headers from '../components/Headers';

const MainLayout = () => {
    return (
        <div>
            <div>
                <Headers></Headers>
            </div>
           <div className='max-w-7xl mx-auto'>
             <Outlet></Outlet>
           </div>
        </div>
    );
};

export default MainLayout;