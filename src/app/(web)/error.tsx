'use client';

import React from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Log error for debugging
  console.error('Application error:', error);

  return (
    <div className='container mx-auto px-4 py-8'>
      <h2 className='font-montserrat text-secondary text-2xl font-bold mb-6'>
        Quelque chose s&#39;est mal passé !
      </h2>
      <p className='text-forest mb-4'>
        Nous sommes désolés, une erreur inattendue s&#39;est produite.
      </p>
      <button
        onClick={() => reset()}
        className='bg-primary hover:bg-secondary text-white px-6 py-3 rounded font-montserrat font-medium transition-colors'
      >
        Réessayer
      </button>
    </div>
  );
}
