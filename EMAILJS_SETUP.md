# EmailJS Setup Guide

This guide will help you set up EmailJS for the contact form functionality on the Techethix website.

## What is EmailJS?

EmailJS allows you to send emails directly from your client-side JavaScript code without needing a backend server. It's perfect for contact forms on static websites.

## Setup Instructions

### 1. Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (up to 200 emails/month)
3. Verify your email address

### 2. Add an Email Service

1. In the EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the instructions to connect your email account
5. Copy your **Service ID** (you'll need this later)

### 3. Create an Email Template

1. Go to **Email Templates**
2. Click **Create New Template**
3. Use the following template structure:

```
Subject: New Contact from {{from_name}}

From: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
This message was sent from the Techethix contact form.
```

4. Save the template and copy your **Template ID**

### 4. Get Your Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (also called API Key)
3. Copy this key

### 5. Configure Environment Variables

1. Create a `.env` file in the root of your project (or use the Replit Secrets)
2. Add the following variables with your actual values:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 6. Restart the Application

After adding the environment variables, restart your application for the changes to take effect.

## Testing

1. Navigate to the contact form on your website
2. Fill out all fields with test data
3. Submit the form
4. Check your email inbox for the message
5. You should also see a success message on the website

## Troubleshooting

### Form submits but no email received

- Check that all environment variables are correctly set
- Verify your EmailJS service is active
- Check the EmailJS dashboard for error logs
- Ensure your email provider allows EmailJS connections

### "Failed to send message" error

- Verify your Public Key is correct
- Check that the Service ID and Template ID match your EmailJS account
- Make sure you haven't exceeded your monthly email limit

### Mock mode (development)

If EmailJS is not configured, the form will still work in "mock mode":
- Form submissions will be logged to the console
- You'll see a message indicating mock mode is active
- No actual emails will be sent

## Security Notes

- Never commit your `.env` file to version control
- Use Replit Secrets for production deployments
- The Public Key is safe to use in client-side code (it's designed for this purpose)
- EmailJS has rate limiting built-in to prevent abuse

## Support

For more help, visit:
- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [EmailJS FAQ](https://www.emailjs.com/docs/faq/)
