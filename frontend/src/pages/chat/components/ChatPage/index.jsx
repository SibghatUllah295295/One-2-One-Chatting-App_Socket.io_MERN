import React from 'react';

import Header from './components/Header';
import Body from './components/Body';
import Footer from './components/Footer';

const ChatPage = () => {
    return (
        <div
            className='w-full flex flex-col  bg-slate-800 text-white fixed sm:static sm:flex-1'
        >
            <Header />
            <Body />
            <Footer />
        </div>
    )
}

export default ChatPage