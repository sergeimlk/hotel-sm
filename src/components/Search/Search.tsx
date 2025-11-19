'use client';

import { useRouter } from 'next/navigation';
import React from 'react';
import { ChangeEvent, FC } from 'react';

type Props = {
  roomTypeFilter: string;
  searchQuery: string;
  setRoomTypeFilter: (value: string) => void;
  setSearchQuery: (value: string) => void;
};

const Search: FC<Props> = ({
  roomTypeFilter,
  searchQuery,
  setRoomTypeFilter,
  setSearchQuery,
}) => {
  const router = useRouter();

  const handleRoomTypeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setRoomTypeFilter(event.target.value);
  };

  const handleSearchQueryChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleFilterClick = () => {
    router.push(`/rooms?roomType=${roomTypeFilter}&searchQuery=${searchQuery}`);
  };

  return (
    <section className='bg-beige px-6 py-8 rounded-xl shadow-sm'>
      <div className='container mx-auto flex gap-6 flex-wrap justify-between items-end'>
        <div className='w-full md:w-1/3 lg:w-auto mb-4 md:mb-0'>
          <label className='block font-opensans font-medium mb-3 text-forest text-sm'>
            Type de chambre
          </label>
          <div className='relative'>
            <select
              value={roomTypeFilter}
              onChange={handleRoomTypeChange}
              className='w-full px-4 py-3 bg-white border border-gray-300 rounded-lg font-opensans text-forest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none'
            >
              <option value=''>Tous les types</option>
              <option value='basic'>Chambre Standard</option>
              <option value='luxury'>Chambre Luxe</option>
              <option value='suite'>Suite</option>
            </select>
          </div>
        </div>

        <div className='w-full md:w-1/2 lg:w-auto mb-4 md:mb-0 flex-1'>
          <label className='block font-opensans font-medium mb-3 text-forest text-sm'>
            Recherche
          </label>
          <input
            type='search'
            id='search'
            placeholder='Rechercher une chambre...'
            className='w-full px-4 py-3 bg-white border border-gray-300 rounded-lg font-opensans text-forest placeholder:text-forest/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
            value={searchQuery}
            onChange={handleSearchQueryChange}
          />
        </div>

        <button
          className='bg-primary hover:bg-secondary text-white px-6 py-3 rounded-lg font-montserrat font-semibold transition-all duration-300 hover:shadow-lg whitespace-nowrap'
          type='button'
          onClick={handleFilterClick}
        >
          Rechercher
        </button>
      </div>
    </section>
  );
};

export default Search;
