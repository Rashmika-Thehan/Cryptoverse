import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // 1. Import this
import App from './App';
import 'antd/dist/antd.css';

const root = createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <BrowserRouter> {/* 2. Wrap App here */}
            <App />
        </BrowserRouter>
    </React.StrictMode>
);