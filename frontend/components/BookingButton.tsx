'use client';

import { useState } from 'react';
import InquiryModal from '@/components/InquiryModal';
import { Calendar } from 'lucide-react';

interface BookingButtonProps {
  tourTitle?: string;
  tourId?: number;
  price?: number | string;
  className?: string;
  buttonText?: string;
}

export default function BookingButton({
  tourTitle,
  tourId,
  price,
  className,
  buttonText = 'Book / Ask Price Quote',
}: BookingButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={
          className ||
          'w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-stone-950 font-bold py-3.5 rounded-xl hover:from-amber-400 hover:to-yellow-400 transition-all shadow-lg text-sm flex items-center justify-center gap-2 cursor-pointer'
        }
      >
        <Calendar className="w-4 h-4" /> {buttonText}
      </button>

      <InquiryModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        tourTitle={tourTitle}
        tourId={tourId}
      />
    </>
  );
}
