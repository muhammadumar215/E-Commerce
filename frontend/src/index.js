import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import {Elements} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe("pk_test_51ShDJ4H313mwwY162m5Ikzac9rkd1fFzjDqvpCbvuLqVw4Uglpzww5DZ82LHCQFYkCoP0zWC3tPzqoaQSSSIA4CD006nasbHWQ");

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Elements stripe={stripePromise}>
  <BrowserRouter>
  <React.StrictMode>
    <App />
  </React.StrictMode>
  </BrowserRouter>
  </Elements>
);

/*Element provide stripe context for all components */
