# EmailJS Setup Guide

This guide will help you configure EmailJS for your contact form to send emails directly to **mritunjaykumarmukul@gmail.com**.

## Step-by-Step Setup

### 1. Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up"** (Free account is sufficient)
3. Complete the registration process

### 2. Create an Email Service

1. In your EmailJS dashboard, go to **"Email Services"**
2. Click **"Add New Service"**
3. Choose your email provider:
   - **Gmail** (Recommended)
   - **Outlook**
   - **Yahoo**
   - Or any other provider
4. Follow the setup instructions for your chosen provider
5. **Copy your Service ID** (you'll need this later)

### 3. Create an Email Template

1. Go to **"Email Templates"** in the dashboard
2. Click **"Create New Template"**
3. Use the following template:

**Template Name:** Portfolio Contact Form

**Subject:** New Contact Form Submission - {{subject}}

**Content:**
```
Hello Mritunjay,

You have received a new message from your portfolio contact form.

From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
This email was sent from your portfolio website.
```

4. In the **"To Email"** field, enter: `mritunjaykumarmukul@gmail.com`
5. Click **"Save"**
6. **Copy your Template ID** (you'll need this later)

### 4. Get Your Public Key

1. Go to **"Account"** → **"General"** in the EmailJS dashboard
2. Find **"Public Key"** section
3. **Copy your Public Key** (you'll need this later)

### 5. Update Your Portfolio Code

1. Open `script.js` in your code editor
2. Find the `EMAILJS_CONFIG` object (around line 105)
3. Replace the placeholders with your actual values:

```javascript
const EMAILJS_CONFIG = {
    public_key: 'jBoNOfSCuWrmQAwv6',      // From Step 4
    service_id: 'service_19348tm',       // From Step 2
    template_id: 'template_dq0307v'      // From Step 3
};
```

**Example:**
```javascript
const EMAILJS_CONFIG = {
    public_key: 'jBoNOfSCuWrmQAwv6',
    service_id: 'service_19348tm',
    template_id: 'template_dq0307v'
};
```

### 6. Test Your Contact Form

1. Open your portfolio website
2. Navigate to the **"Get In Touch"** section
3. Fill out the contact form with test data
4. Click **"Send Message"**
5. You should see: **"Message sent successfully!"**
6. Check your email inbox at **mritunjaykumarmukul@gmail.com**

## Troubleshooting

### Form shows "EmailJS is not configured"
- Make sure you've replaced all three placeholders in `script.js`
- Check that there are no extra spaces or quotes
- Verify your Public Key, Service ID, and Template ID are correct

### Form shows "Something went wrong. Please try again."
- Check the browser console (F12) for error messages
- Verify your EmailJS service is active
- Make sure your email template has the correct variable names:
  - `{{from_name}}`
  - `{{from_email}}`
  - `{{subject}}`
  - `{{message}}`
- Check that your email service is properly connected

### Emails not received
- Check your spam/junk folder
- Verify the "To Email" in your template is: `mritunjaykumarmukul@gmail.com`
- Check EmailJS dashboard for delivery status
- Make sure your email service is verified

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- Basic email templates
- Standard support

This should be sufficient for a portfolio website. If you need more, consider upgrading to a paid plan.

## Security Note

Your Public Key is safe to use in client-side code. EmailJS is designed to work this way. However, never share your Private Key or Service credentials.

---

**Need Help?** Visit [EmailJS Documentation](https://www.emailjs.com/docs/) or contact EmailJS support.

