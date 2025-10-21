import React from "react";
import { Loader } from "lucide-react";

const LoadingSpinner: React.FC = () => {
  return (
    <div className='flex items-center justify-center min-h-screen bg-brutal-accent'>
      <div className='text-center'>
        <div className='bg-brutal-white border-5 border-brutal-black shadow-brutal-2xl p-12 transform -rotate-2'>
          <div className='animate-bounce mb-6 transform rotate-2'>
            <div className='w-20 h-20 bg-brutal-primary border-4 border-brutal-black mx-auto flex items-center justify-center shadow-brutal-lg'>
              <Loader className='w-10 h-10 text-brutal-white animate-spin' />
            </div>
          </div>
          <h2 className='font-brutal text-3xl font-black text-brutal-black mb-4 uppercase transform skew-x-3'>
            LOADING
          </h2>
          <p className='font-mono text-base text-brutal-gray-700 font-bold uppercase tracking-wider transform -skew-x-2'>
            Getting your data ready...
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
