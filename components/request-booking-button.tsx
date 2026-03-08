'use client';

import { useState } from 'react';
import { BookingModal } from '@/components/booking-modal';

interface RequestBookingButtonProps {
  tourId: string;
  tourName: string;
  pricePerPerson: number;
  className?: string;
  children?: React.ReactNode;
}

export function RequestBookingButton({
  tourId,
  tourName,
  pricePerPerson,
  className = 'mt-6 block w-full rounded-full bg-foreground py-3 text-center text-background font-medium transition hover:opacity-90',
  children = 'Request Booking',
}: RequestBookingButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={className}>
        {children}
      </button>
      <BookingModal
        key={tourId}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        tourId={tourId}
        tourName={tourName}
        pricePerPerson={pricePerPerson}
      />
    </>
  );
}
