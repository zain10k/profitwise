# Formspree Setup Guide

## Quick Setup Steps

1. **Sign up at https://formspree.io**
2. **Create a new form** and copy the Form ID
3. **Replace `YOUR_FORMSPREE_ID`** in the code with your actual Form ID
4. **Configure email notifications** in Formspree dashboard
5. **Test the form**

## Form IDs Needed

- **Contact Form**: `src/pages/Contact.tsx` - Line 32
- **Book Consultation**: `src/pages/BookConsultation.tsx` - Line 12
- **Job Application**: `src/pages/JobApplication.tsx` - (Currently using custom handler, can be converted)

## Email Template Location

The email template is provided in the code comments or can be set in Formspree dashboard under:
**Settings → Email Notifications → Custom Email Template**

## Testing

After connecting:
1. Fill out the form on your website
2. Submit it
3. Check your email inbox
4. Verify all fields are received correctly

## Troubleshooting

- **Form not submitting**: Check browser console for errors
- **Not receiving emails**: Check Formspree spam folder, verify email in settings
- **Fields missing**: Ensure all input `name` attributes match Formspree field names

