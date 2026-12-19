import express from 'express';
import { z } from 'zod';
import Enquiry from '../models/Enquiry.js';
import { publicFormLimiter } from '../middleware/rateLimiters.js';
import { buildWhatsAppUrl, generateReferenceId, sanitizeObject } from '../utils/sanitize.js';
import { getEmailProviderStatus, notifyOwnerOfEnquiry } from '../utils/notify.js';

const router = express.Router();

// Email is optional so guests can submit fast partial enquiries with just name + phone!
const optionalEmail = z
  .string()
  .max(160)
  .optional()
  .default('')
  .refine((v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address.');

const enquirySchema = z.object({
  guestName: z.string().min(2, 'Please enter your name.').max(120),
  phone: z.string().min(7, 'Please enter a valid phone/WhatsApp number.').max(30),
  email: optionalEmail,
  checkIn: z.string().max(40).optional().default(''),
  checkOut: z.string().max(40).optional().default(''),
  adults: z.coerce.number().int().min(1).max(30).optional().default(2),
  children: z.coerce.number().int().min(0).max(20).optional().default(0),
  selectedPackage: z.string().max(160).optional().default(''),
  selectedProperty: z.string().max(160).optional().default(''),
  selectedDestination: z.string().max(160).optional().default(''),
  stayRequirement: z.string().max(160).optional().default(''),
  trekRequirement: z.string().max(160).optional().default(''),
  travelStyle: z.string().max(80).optional().default(''),
  pickupPoint: z.string().max(120).optional().default(''),
  dietaryNeeds: z.string().max(240).optional().default(''),
  message: z.string().max(2000).optional().default(''),
  sourcePage: z.string().max(160).optional().default(''),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: 'Please consent to be contacted regarding your enquiry.' }),
  }),
});

const contactSchema = z.object({
  guestName: z.string().min(2, 'Please enter your name.').max(120),
  phone: z.string().min(7, 'Please enter a valid phone number.').max(30),
  email: optionalEmail,
  message: z.string().min(5, 'Please share a short message.').max(2000),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: 'Please consent to be contacted.' }),
  }),
});

function formatWhatsAppText(doc) {
  const parts = [
    `Namaste Hidden Kumaon!`,
    `Reference: ${doc.referenceId}`,
    `Name: ${doc.guestName}`,
    doc.selectedPackage ? `Circuit: ${doc.selectedPackage}` : '',
    doc.selectedDestination ? `Destination: ${doc.selectedDestination}` : '',
    doc.selectedProperty ? `Stay: ${doc.selectedProperty}` : '',
    doc.stayRequirement ? `Stay Requirement: ${doc.stayRequirement}` : '',
    doc.trekRequirement ? `Trek Requirement: ${doc.trekRequirement}` : '',
    doc.checkIn ? `Dates: ${doc.checkIn}${doc.checkOut ? ` to ${doc.checkOut}` : ''}` : '',
    `Travellers: ${doc.adults} adult(s), ${doc.children} child(ren)`,
    doc.pickupPoint ? `Pickup: ${doc.pickupPoint}` : '',
    doc.message ? `Note: ${doc.message}` : '',
  ].filter(Boolean);
  return parts.join('\n');
}

// POST /api/enquiries
router.post('/enquiries', publicFormLimiter, async (req, res, next) => {
  try {
    const clean = sanitizeObject(req.body);
    const parsed = enquirySchema.safeParse(clean);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Please check the highlighted enquiry fields.',
        details: parsed.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
      });
    }

    const referenceId = generateReferenceId('HK');
    const doc = await Enquiry.create({
      ...parsed.data,
      referenceId,
      type: 'trip-enquiry',
      status: 'new',
    });

    const emailResult = await notifyOwnerOfEnquiry(doc);
    const emailStatus = getEmailProviderStatus();
    const whatsappText = formatWhatsAppText(doc);
    return res.status(201).json({
      message:
        'Enquiry saved. Our team will discuss your itinerary, availability and customised pricing directly — no instant booking or charge.',
      data: {
        referenceId: doc.referenceId,
        createdAt: doc.createdAt,
        bookingConfirmed: false,
        emailNotificationSent: emailResult.sent,
        emailProviderConfigured: emailStatus.configured,
        whatsappUrl: buildWhatsAppUrl(whatsappText),
        whatsappMessage: whatsappText,
      },
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/contact
router.post('/contact', publicFormLimiter, async (req, res, next) => {
  try {
    const clean = sanitizeObject(req.body);
    const parsed = contactSchema.safeParse(clean);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Please complete all required fields.',
        details: parsed.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
      });
    }

    const referenceId = generateReferenceId('HKC');
    const doc = await Enquiry.create({
      ...parsed.data,
      referenceId,
      type: 'contact',
      adults: 1,
      children: 0,
      status: 'new',
    });

    const emailResult = await notifyOwnerOfEnquiry(doc);
    return res.status(201).json({
      message: 'Message received. We will reply after reviewing your note.',
      data: {
        referenceId: doc.referenceId,
        createdAt: doc.createdAt,
        emailNotificationSent: emailResult.sent,
        whatsappUrl: buildWhatsAppUrl(`Namaste Hidden Kumaon! Ref: ${doc.referenceId} — ${doc.message}`),
      },
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
