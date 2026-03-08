'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { bookingSchema, type BookingFormData } from '@/lib/validations/booking';
import { X } from 'lucide-react';
import { format } from 'date-fns';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  tourId: string;
  tourName: string;
  pricePerPerson: number;
}

export function BookingModal({
  isOpen,
  onClose,
  tourId,
  tourName,
  pricePerPerson,
}: BookingModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      tourId,
      numberOfPeople: 2,
      agreedToTerms: false,
      agreedToCancellation: false,
    },
  });

  const numberOfPeople = watch('numberOfPeople');
  const totalPrice = numberOfPeople * pricePerPerson;

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const json = await response.json().catch(() => ({}));
        throw new Error(json.error || 'Booking failed');
      }

      const json = await response.json();
      setSubmitSuccess(true);
      setEmailSent(Boolean(json.emailSent));
      setBookingRef(json.bookingReference || null);
      reset();
    } catch (error) {
      console.error('Booking error:', error);
      alert(error instanceof Error ? error.message : 'Booking failed. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-background border border-border rounded-2xl shadow-xl">
        <div className="sticky top-0 z-10 bg-background border-b border-border px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Book Your Tour</h2>
            <p className="text-sm text-muted-foreground">{tourName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {submitSuccess && (
          <div className="m-6 p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
            <h3 className="font-semibold text-green-800 dark:text-green-200">Booking Request Received!</h3>
            {bookingRef && (
              <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                Reference: <strong>{bookingRef}</strong>
              </p>
            )}
            <p className="text-sm text-green-700 dark:text-green-300 mt-1">
              {emailSent
                ? 'A confirmation email has been sent to your inbox. We\'ll contact you within 24 hours to confirm your booking.'
                : 'Your request has been saved. We\'ll contact you within 24 hours to confirm your booking.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                setSubmitSuccess(false);
                setEmailSent(false);
                setBookingRef(null);
              }}
              className="mt-4 w-full rounded-full bg-foreground py-3 text-background font-medium hover:opacity-90 transition"
            >
              Close
            </button>
          </div>
        )}

        {!submitSuccess && (
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
            <input type="hidden" {...register('tourId')} />

            <div>
              <label className="block text-sm font-medium mb-2">Requested Start Date *</label>
              <input
                type="date"
                {...register('requestedDate')}
                min={format(new Date(), 'yyyy-MM-dd')}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
              />
              {errors.requestedDate && (
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">{errors.requestedDate.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Number of People *</label>
              <input
                type="number"
                {...register('numberOfPeople')}
                min={1}
                max={20}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
              />
              {errors.numberOfPeople && (
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">{errors.numberOfPeople.message}</p>
              )}
              <p className="text-sm text-muted-foreground mt-1">
                Estimated total: €{totalPrice.toLocaleString()}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-2">First Name *</label>
                <input
                  type="text"
                  {...register('firstName')}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                />
                {errors.firstName && (
                  <p className="text-sm text-red-600 dark:text-red-400 mt-1">{errors.firstName.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Last Name *</label>
                <input
                  type="text"
                  {...register('lastName')}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                />
                {errors.lastName && (
                  <p className="text-sm text-red-600 dark:text-red-400 mt-1">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email *</label>
              <input
                type="email"
                {...register('email')}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
              />
              {errors.email && (
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-2">Phone *</label>
                <input
                  type="tel"
                  {...register('phone')}
                  placeholder="+355 XX XXX XXXX"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                />
                {errors.phone && (
                  <p className="text-sm text-red-600 dark:text-red-400 mt-1">{errors.phone.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Country *</label>
                <input
                  type="text"
                  {...register('country')}
                  placeholder="e.g., Italy, Poland, Germany"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
                />
                {errors.country && (
                  <p className="text-sm text-red-600 dark:text-red-400 mt-1">{errors.country.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Special Requests</label>
              <textarea
                {...register('specialRequests')}
                rows={3}
                placeholder="Any special requests or questions?"
                className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Dietary Restrictions</label>
              <textarea
                {...register('dietaryRestrictions')}
                rows={2}
                placeholder="Any dietary restrictions or allergies?"
                className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-foreground"
              />
            </div>

            <div className="space-y-3">
              <label className="flex items-start gap-2">
                <input type="checkbox" {...register('agreedToTerms')} className="mt-1 rounded" />
                <span className="text-sm">
                  I agree to the{' '}
                  <a href="/terms" target="_blank" rel="noopener noreferrer" className="underline">
                    Terms &amp; Conditions
                  </a>{' '}
                  *
                </span>
              </label>
              {errors.agreedToTerms && (
                <p className="text-sm text-red-600 dark:text-red-400">{errors.agreedToTerms.message}</p>
              )}

              <label className="flex items-start gap-2">
                <input type="checkbox" {...register('agreedToCancellation')} className="mt-1 rounded" />
                <span className="text-sm">
                  I agree to the{' '}
                  <a href="/cancellation" target="_blank" rel="noopener noreferrer" className="underline">
                    Cancellation Policy
                  </a>{' '}
                  *
                </span>
              </label>
              {errors.agreedToCancellation && (
                <p className="text-sm text-red-600 dark:text-red-400">{errors.agreedToCancellation.message}</p>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-3 border border-border rounded-full hover:bg-muted transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-6 py-3 bg-foreground text-background rounded-full hover:opacity-90 transition disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Request Booking'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
