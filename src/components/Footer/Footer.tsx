import Link from 'next/link';
import { BsFillSendFill, BsTelephoneOutbound } from 'react-icons/bs';
import React from 'react';

const Footer = () => {
  return (
    <footer className='mt-16 bg-beige py-12'>
      <div className='container mx-auto px-4'>
        <div className='flex flex-col lg:flex-row gap-8'>
          {/* Logo et description */}
          <div className='flex-1'>
            <Link href='/' className='font-montserrat font-bold text-forest text-2xl mb-4 block'>
              Hôtel Clair de Lune
            </Link>
            <p className='text-forest font-opensans text-sm max-w-md'>
              Découvrez l'élégance intemporelle dans nos hôtels ruraux français.
              Réservez votre séjour dans un cadre paisible et naturel.
            </p>
          </div>

          {/* Navigation */}
          <div className='flex-1'>
            <h4 className='font-montserrat font-semibold text-forest text-lg mb-4'>Navigation</h4>
            <ul className='space-y-2 font-opensans text-forest'>
              <li><Link href='/rooms' className='hover:text-primary transition-colors'>Chambres</Link></li>
              <li><Link href='/contact' className='hover:text-primary transition-colors'>Contact</Link></li>
              <li><Link href='/about' className='hover:text-primary transition-colors'>À propos</Link></li>
              <li><Link href='/booking' className='hover:text-primary transition-colors'>Réservation</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className='flex-1'>
            <h4 className='font-montserrat font-semibold text-forest text-lg mb-4'>Contact</h4>
            <div className='space-y-3'>
              <p className='text-forest font-opensans text-sm'>Rue de la Lune<br />75001 Paris, France</p>
              <div className='flex items-center'>
                <BsTelephoneOutbound className='text-primary mr-2' />
                <p className='text-forest font-opensans text-sm'>01 23 45 67 89</p>
              </div>
              <div className='flex items-center'>
                <BsFillSendFill className='text-primary mr-2' />
                <p className='text-forest font-opensans text-sm'>contact@hotelclairdelune.fr</p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className='flex-1'>
            <h4 className='font-montserrat font-semibold text-forest text-lg mb-4'>Services</h4>
            <ul className='space-y-2 font-opensans text-forest text-sm'>
              <li>Restauration</li>
              <li>Wellness & Spa</li>
              <li>Activités locales</li>
              <li>Transport</li>
              <li>Événements</li>
            </ul>
          </div>
        </div>

        <div className='border-t border-forest/20 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center'>
          <p className='text-forest font-opensans text-xs'>
            © 2024 Hôtel Clair de Lune. Tous droits réservés.
          </p>
          <div className='flex gap-6 mt-4 md:mt-0'>
            <Link href='/privacy' className='text-forest font-opensans text-xs hover:text-primary transition-colors'>
              Politique de confidentialité
            </Link>
            <Link href='/terms' className='text-forest font-opensans text-xs hover:text-primary transition-colors'>
              Conditions d'utilisation
            </Link>
          </div>
        </div>
      </div>

      <div className='bg-forest h-2 w-full bottom-0 left-0' />
    </footer>
  );
};

export default Footer;
