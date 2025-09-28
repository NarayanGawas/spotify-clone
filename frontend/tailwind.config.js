/** @type {import('tailwindcss').Confin} */

import { plugin } from 'mongoose';

export default {
   content:["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
   theme:{
    extend:{},
   },
    plugins: {
    "@tailwindcss/postcss": {},
  }
};