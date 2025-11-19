import { FC } from 'react';
import Image from 'next/image';

import { Room } from '@/models/room';
import Link from 'next/link';
import React from 'react';

type Props = {
  room: Room;
};

const RoomCard: FC<Props> = props => {
  const {
    room: { coverImage, name, price, type, description, slug, isBooked },
  } = props;

  const getRoomTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      basic: 'Chambre Standard',
      luxury: 'Chambre Luxe',
      suite: 'Suite',
      deluxe: 'Suite Deluxe',
    };
    return labels[type] || `${type} Room`;
  };

  return (
    <div className='rounded-xl w-72 mb-10 mx-auto md:mx-0 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white'>
      <div className='h-60 overflow-hidden relative'>
        <Image
          src={coverImage.url}
          alt={name}
          width={250}
          height={250}
          className='img scale-animation object-cover w-full h-full'
        />
        {isBooked && (
          <div className='absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full text-xs font-montserrat font-bold'>
            RÉSERVÉ
          </div>
        )}
      </div>

      <div className='p-6 bg-white'>
        <div className='flex justify-between items-start mb-3'>
          <h3 className='font-montserrat font-semibold text-forest text-xl'>{name}</h3>
          <p className='font-montserrat font-bold text-primary text-lg'>€{price}</p>
        </div>

        <p className='font-opensans text-forest/70 text-sm mb-3 uppercase tracking-wide'>
          {getRoomTypeLabel(type)}
        </p>

        <p className='font-opensans text-forest text-sm leading-relaxed mb-6'>
          {description.slice(0, 80)}...
        </p>

        <Link
          href={`/rooms/${slug.current}`}
          className={`inline-block text-center w-full py-3 rounded-lg font-montserrat font-semibold text-lg transition-all duration-300 ${isBooked
              ? 'bg-forest text-white cursor-not-allowed'
              : 'bg-primary hover:bg-secondary text-white hover:-translate-y-1 hover:shadow-lg'
            }`}
        >
          {isBooked ? 'RÉSERVÉ' : 'RÉSERVER'}
        </Link>
      </div>
    </div>
  );
};

export default RoomCard;
