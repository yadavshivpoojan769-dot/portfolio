# Portfolio Website - Mritunjay Kumar

A modern, responsive portfolio website for a Full-Stack App Developer built with HTML, CSS, and JavaScript.

## Features

- 🎨 Modern, clean design with smooth animations
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Smooth scrolling and interactive elements
- 📧 Contact form integrated with EmailJS
- 🎯 All sections: Hero, About, Skills, Projects, Certifications, Achievements, Contact
- 🌈 Beautiful gradient color scheme
- ✨ Scroll-triggered animations

## Setup Instructions

### 1. Basic Setup

1. Clone or download this repository
2. Open `index.html` in your browser to view the portfolio

### 2. EmailJS Configuration (For Contact Form)

To enable the contact form functionality, you need to set up EmailJS:

1. **Create an EmailJS Account**
   - Go to [https://www.emailjs.com/](https://www.emailjs.com/)
   - Sign up for a free account

2. **Create an Email Service**
   - In EmailJS dashboard, go to "Email Services"
   - Click "Add New Service"
   - Choose your email provider (Gmail, Outlook, etc.)
   - Follow the setup instructions
   - Note your **Service ID**

3. **Create an Email Template**
   - Go to "Email Templates"
   - Click "Create New Template"
   - Use these template variables:
     - `{{from_name}}` - Sender's name
     - `{{from_email}}` - Sender's email
     - `{{subject}}` - Email subject
     - `{{message}}` - Email message
   - Set "To Email" to: `mritunjaykumarmukul@gmail.com`
   - Save and note your **Template ID**

4. **Get Your Public Key**
   - Go to "Account" → "General"
   - Copy your **Public Key**

5. **Update the JavaScript File**
   - Open `script.js`
   - Replace `YOUR_PUBLIC_KEY` with your EmailJS Public Key (line ~47)
   - Replace `YOUR_SERVICE_ID` with your Service ID (line ~70)
   - Replace `YOUR_TEMPLATE_ID` with your Template ID (line ~71)

Example:
```javascript
emailjs.init("your-actual-public-key-here");
const serviceID = 'your-service-id';
const templateID = 'your-template-id';
```

### 3. Customize Your Profile Image

Replace the placeholder image in `index.html`:
- Find the line with: `<img src="https://via.placeholder.com/300x300?text=Mritunjay+Kumar" ...>`
- Replace the `src` attribute with your actual profile image URL or path

### 4. Project Images

Update project images in `index.html`:
- Find the project image tags in the Projects section
- Replace placeholder URLs with your actual project screenshots/images

## File Structure

```
Portfolio/
│
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Sections

1. **Hero Section** - Introduction with profile image and social links
2. **About Me** - Personal information and hobbies
3. **Skills** - Technical and soft skills organized by category
4. **Projects** - Showcase of your work with project cards
5. **Certifications** - Professional certifications and achievements
6. **Achievements** - Extra-curricular accomplishments
7. **Contact** - Contact form and contact information

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

You can deploy this portfolio to:

- **Netlify**: Drag and drop the folder or connect to Git
- **Vercel**: Import your repository
- **GitHub Pages**: Push to a GitHub repository and enable Pages
- **Any static hosting service**

## Customization

### Colors
Edit the CSS variables in `styles.css` (lines 3-15) to change the color scheme:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
    /* ... */
}
```

### Fonts
The website uses Google Fonts (Poppins). To change:
1. Update the Google Fonts link in `index.html`
2. Update the `font-family` in `styles.css`

## Contact

**Mritunjay Kumar**
- Email: mritunjaykumarmukul@gmail.com
- Phone: +91 9508175180
- LinkedIn: [www.linkedin.com/in/mritunjay-kumar-58b8b7292](https://www.linkedin.com/in/mritunjay-kumar-58b8b7292)
- Location: Rampur Khajuria, East Champaran, Bihar

## License

This portfolio template is free to use and modify for personal or commercial projects.

---

**Built with ❤️ for Mritunjay Kumar**

