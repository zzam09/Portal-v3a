import React from 'react';

interface LoaderProps {
  text?: string;
}

export function Loader({ text = "Loading profile..." }: LoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 min-h-[300px] text-center">
      <div className="w-10 h-10 border-2 border-[#c5a059] border-t-transparent rounded-full animate-spin mb-4" />
      <span className="font-mono text-xs uppercase text-zinc-500 tracking-wider animate-pulse">
        {text}
      </span>
    </div>
  );
}

export default Loader;
