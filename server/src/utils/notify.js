/**
 * Email notification & media storage integration readiness checks.
 * Never claims emails were sent or files were uploaded unless a real provider is configured.
 */

export function getEmailProviderStatus() {
  const configured = Boolean(
    (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) ||
      process.env.RESEND_API_KEY
  );
  return {
    configured,
    provider: process.env.RESEND_API_KEY
      ? 'Resend'
      : configured
        ? 'SMTP'
        : 'none',
    note: configured
      ? 'Notification provider credentials detected.'
      : 'Email provider not configured. Enquiries are saved to MongoDB (when connected) and WhatsApp click-to-chat is active.',
  };
}

export function getMediaStorageStatus() {
  const configured = Boolean(
    (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) ||
      (process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID)
  );
  return {
    configured,
    provider: process.env.CLOUDINARY_CLOUD_NAME
      ? 'Cloudinary'
      : process.env.S3_BUCKET
        ? 'S3-Compatible'
        : 'none',
    note: configured
      ? 'Cloud media storage configured.'
      : 'Cloud video upload storage (Cloudinary/S3) is not yet configured. Admins can paste verified HTTPS/local video URLs until storage credentials are added.',
  };
}

export async function notifyOwnerOfEnquiry(enquiryDoc) {
  const status = getEmailProviderStatus();
  if (!status.configured) {
    return { sent: false, reason: 'Email provider not configured.' };
  }
  // Placeholder hook for Resend / Nodemailer integration once credentials are provided.
  console.log(`[Notify] Ready to dispatch enquiry ${enquiryDoc.referenceId} via ${status.provider}`);
  return { sent: false, reason: 'Provider adapter pending activation with owner SMTP/Resend credentials.' };
}
