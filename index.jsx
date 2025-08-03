import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import {CreateRoot} from 'react-dom/client';   
import App from './App.jsx';

const rootElement = document.getElementById('root');
const root = CreateRoot(rootElement);
root.render(<App />);