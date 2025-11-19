import Image from 'next/image';
import React from 'react';

export const heading1 = (
  <>
    <h1 className='font-montserrat font-bold text-3xl md:text-6xl text-primary mb-6'>
      Découvrez Notre Hôtel Exquis
    </h1>
    <p className='text-beige dark:text-gray-200 mb-12 max-w-lg font-opensans text-lg'>
      Vivez une expérience unique dans un hôtel baigné d'histoire et d'élégance intemporelle.
    </p>
    <button className='bg-primary hover:bg-secondary text-white px-6 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 shadow-lg hover:shadow-xl'>
      Commencer
    </button>
  </>
);

export const section2 = (
  <div className='md:grid hidden gap-8 grid-cols-1'>
    <div className='rounded-2xl overflow-hidden h-48'>
      <Image
        src='/images/hero-1.jpeg'
        alt='hero-1'
        width={300}
        height={300}
        className='img scale-animation'
      />
    </div>

    <div className='grid grid-cols-2 gap-8 h-48'>
      <div className='rounded-2xl overflow-hidden'>
        <Image
          src='/images/hero-2.jpeg'
          alt='hero-2'
          width={300}
          height={300}
          className='img scale-animation'
        />
      </div>
      <div className='rounded-2xl overflow-hidden'>
        <Image
          src='/images/hero-3.jpeg'
          alt='hero-3'
          width={300}
          height={300}
          className='img scale-animation'
        />
      </div>
    </div>
  </div>
);
