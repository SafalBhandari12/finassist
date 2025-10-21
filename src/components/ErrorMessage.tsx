import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className='flex items-center justify-center min-h-screen bg-brutal-accent'>
      <div className='text-center'>
        <div className='bg-brutal-error border-5 border-brutal-black shadow-brutal-2xl p-12 text-brutal-white transform rotate-1'>
          <div className='mb-6 transform -rotate-1'>
            <div className='w-20 h-20 bg-brutal-white border-4 border-brutal-black mx-auto flex items-center justify-center shadow-brutal-lg'>
              <AlertTriangle className='w-10 h-10 text-brutal-error' />
            </div>
          </div>
          <h2 className='font-brutal text-3xl font-black mb-6 text-brutal-white uppercase transform -skew-x-3'>
            ERROR OCCURRED
          </h2>
          <p className='font-mono text-base mb-8 max-w-md text-brutal-white font-bold transform skew-x-2'>
            {message}
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className='bg-brutal-white text-brutal-black border-4 border-brutal-black px-8 py-4 font-brutal font-black shadow-brutal hover:shadow-brutal-lg transition-all duration-100 hover:transform hover:translate-x-2 hover:translate-y-2 uppercase flex items-center gap-3 mx-auto transform -rotate-1'
            >
              <RefreshCw className='w-5 h-5' />
              TRY AGAIN
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;
