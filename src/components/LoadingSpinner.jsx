import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="animate-pulseSlow rounded-full h-16 w-16 border-4 border-transparent bg-gradient-to-r from-pastelMint via-pastelPeach to-pastelLavender p-1">
        <div className="rounded-full h-full w-full bg-white animate-spin border-4 border-t-pastelMint"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
