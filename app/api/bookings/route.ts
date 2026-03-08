import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { bookingSchema } from '@/lib/validations/booking';
import { Resend } from 'resend';
import { format } from 'date-fns';

// Resend sandbox (onboarding@resend.dev) can ONLY send to the Resend account owner's email.
// So we always send both emails to ADMIN_EMAIL when using this from address. No exceptions.
const RESEND_FROM = 'BestBalkanTours <onboarding@resend.dev>';
const USING_SANDBOX_FROM = true; // Set false after verifying your domain in Resend and changing RESEND_FROM

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY || process.env.RESEND_KEY;
  if (!apiKey || apiKey.trim() === '') return null;
  return new Resend(apiKey.trim());
}

function generateBookingReference(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 7);
  return `BBT-${timestamp}-${random}`.toUpperCase();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validatedData = bookingSchema.parse(body);

    const tour = await prisma.tour.findUnique({
      where: { id: validatedData.tourId },
      include: {
        pricingTiers: {
          where: { active: true },
          orderBy: { groupSize: 'asc' },
        },
      },
    });

    if (!tour) {
      return NextResponse.json({ error: 'Tour not found' }, { status: 404 });
    }

    const tiers = tour.pricingTiers;
    const matchingTier = tiers.find((t) => t.groupSize === validatedData.numberOfPeople);
    const fallbackTier = tiers.length > 0 ? tiers[tiers.length - 1] : null;
    const pricePerPerson = matchingTier?.pricePerPerson ?? fallbackTier?.pricePerPerson ?? 0;
    const totalPrice = pricePerPerson * validatedData.numberOfPeople;

    const bookingReference = generateBookingReference();

    const booking = await prisma.booking.create({
      data: {
        bookingReference,
        tourId: validatedData.tourId,
        requestedDate: new Date(validatedData.requestedDate),
        numberOfPeople: validatedData.numberOfPeople,
        pricePerPerson,
        totalPrice,
        currency: 'EUR',
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        email: validatedData.email,
        phone: validatedData.phone,
        country: validatedData.country,
        specialRequests: validatedData.specialRequests || null,
        dietaryRestrictions: validatedData.dietaryRestrictions || null,
        agreedToTerms: validatedData.agreedToTerms,
        agreedToCancellation: validatedData.agreedToCancellation,
        status: 'PENDING',
      },
    });

    const formattedDate = format(new Date(validatedData.requestedDate), 'MMMM d, yyyy');
    // Use only ADMIN_EMAIL from env (no fallback). .env.local overrides .env - ensure ADMIN_EMAIL is set in the file that wins.
    const adminEmail = (process.env.ADMIN_EMAIL ?? '').trim();
    if (adminEmail) {
      console.log('[Bookings API] Sending emails to ADMIN_EMAIL:', adminEmail);
    } else {
      console.warn('[Bookings API] ADMIN_EMAIL is not set; admin notification will be skipped.');
    }
    let customerEmailSent = false;
    let adminEmailSent = false;

    const resend = getResendClient();
    if (resend && adminEmail) {
      // With sandbox from address, Resend only allows sending to your account email. Both emails go to ADMIN_EMAIL.
      try {
        const customerResult = await resend.emails.send({
          from: RESEND_FROM,
          to: USING_SANDBOX_FROM ? [adminEmail] : [validatedData.email],
          replyTo: adminEmail || undefined,
          subject: `Booking Received - ${tour.name}`,
          html: `
            <h2>Thank you for your booking request!</h2>
            <p>Dear ${validatedData.firstName},</p>
            <p>We've received your booking request for <strong>${tour.name}</strong>.</p>
            <h3>Booking Details:</h3>
            <ul>
              <li><strong>Reference:</strong> ${bookingReference}</li>
              <li><strong>Tour:</strong> ${tour.name}</li>
              <li><strong>Requested Date:</strong> ${formattedDate}</li>
              <li><strong>Number of People:</strong> ${validatedData.numberOfPeople}</li>
              <li><strong>Estimated Price:</strong> €${totalPrice.toLocaleString()}</li>
            </ul>
            <p>We'll review your request and contact you within 24 hours to confirm availability and finalize details.</p>
            <p>If you have any questions, feel free to reply to this email.</p>
            <p>Best regards,<br/>BestBalkanTours Team</p>
          `,
        });
        if (customerResult.data?.id) {
          customerEmailSent = true;
        } else {
          console.error('[Bookings API] Customer email response:', customerResult.error);
        }
      } catch (emailError) {
        console.error('[Bookings API] Customer email failed:', emailError);
      }

      try {
        const adminResult = await resend.emails.send({
          from: RESEND_FROM,
          to: [adminEmail],
            replyTo: validatedData.email,
            subject: `New Booking: ${tour.name} - ${bookingReference}`,
            html: `
              <h2>New Booking Request</h2>
              <h3>Booking Details:</h3>
              <ul>
                <li><strong>Reference:</strong> ${bookingReference}</li>
                <li><strong>Tour:</strong> ${tour.name}</li>
                <li><strong>Requested Date:</strong> ${formattedDate}</li>
                <li><strong>Number of People:</strong> ${validatedData.numberOfPeople}</li>
                <li><strong>Estimated Price:</strong> €${totalPrice.toLocaleString()}</li>
              </ul>
              <h3>Customer Details:</h3>
              <ul>
                <li><strong>Name:</strong> ${validatedData.firstName} ${validatedData.lastName}</li>
                <li><strong>Email:</strong> ${validatedData.email}</li>
                <li><strong>Phone:</strong> ${validatedData.phone}</li>
                <li><strong>Country:</strong> ${validatedData.country}</li>
              </ul>
              ${validatedData.specialRequests ? `<p><strong>Special Requests:</strong><br/>${validatedData.specialRequests}</p>` : ''}
              ${validatedData.dietaryRestrictions ? `<p><strong>Dietary Restrictions:</strong><br/>${validatedData.dietaryRestrictions}</p>` : ''}
              <p>Please respond to the customer within 24 hours.</p>
            `,
          });
          if (adminResult.data?.id) {
            adminEmailSent = true;
          } else {
            console.error('[Bookings API] Admin email response:', adminResult.error);
          }
        } catch (emailError) {
          console.error('[Bookings API] Admin email failed:', emailError);
        }
    } else {
      if (!resend) console.warn('[Bookings API] RESEND_API_KEY not set; skipping emails.');
      if (!adminEmail) console.warn('[Bookings API] ADMIN_EMAIL not set; skipping emails (required when using Resend sandbox).');
    }

    return NextResponse.json({
      success: true,
      bookingReference,
      bookingId: booking.id,
      emailSent: customerEmailSent,
    });
  } catch (error) {
    console.error('Booking creation error:', error);
    if (error && typeof error === 'object' && 'issues' in error) {
      return NextResponse.json(
        { error: 'Validation failed', details: (error as { issues: unknown }).issues },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}
