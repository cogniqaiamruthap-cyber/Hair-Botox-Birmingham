# Hair Botox Birmingham - Floractive Training Academy Website

A professional, conversion-focused website for Hair Botox Birmingham's training academy and treatment center.

## 🎯 Features

### Training Academy Portal
- **Course Listings**: Nanoplastia Masterclass & Hair Botox Certification
- **Detailed Course Information**: Pricing, dates, inclusions, prerequisites
- **Course Comparison Table**: Side-by-side feature comparison
- **Booking System**: Integrated with WhatsApp for instant confirmations

### Treatment Services
- **Service Cards**: Nanoplastia, Hair Botox, Model appointments
- **Before/After Gallery**: Filterable transformation showcase
- **Treatment Booking**: Direct booking with WhatsApp integration

### AI Chatbot
- **24/7 FAQ Assistant**: Answers common questions instantly
- **Course Guidance**: Explains differences between treatments
- **Lead Qualification**: Captures visitor information
- **Smart Responses**: Context-aware conversation flow

### Additional Features
- **Responsive Design**: Mobile-first, works on all devices
- **SEO Optimized**: Meta tags, semantic HTML, structured data
- **Premium Design**: Brown/gold color scheme with modern animations
- **WhatsApp Integration**: Direct booking confirmations
- **Social Media Links**: Instagram, Facebook integration
- **Google Maps**: Location embed

## 📁 Project Structure

```
Hair Botox Birmingham/
├── index.html              # Main landing page
├── css/
│   └── styles.css          # Custom styles
├── js/
│   ├── script.js           # Main interactions
│   └── chatbot.js          # AI chatbot logic
├── images/
│   ├── logo.png            # Academy logo (add your own)
│   ├── favicon.ico         # Favicon (add your own)
│   ├── hero-bg.jpg         # Hero background (add your own)
│   ├── academy.jpg         # About section image (add your own)
│   ├── icons/
│   │   ├── nanoplastia.png # Course icon (add your own)
│   │   └── hair-botox.png  # Course icon (add your own)
│   ├── treatments/
│   │   ├── nanoplastia.jpg # Treatment image (add your own)
│   │   ├── hair-botox.jpg  # Treatment image (add your own)
│   │   └── model.jpg       # Model booking image (add your own)
│   └── gallery/
│       ├── before-after-1.jpg  # Gallery images (add your own)
│       ├── before-after-2.jpg
│       ├── before-after-3.jpg
│       ├── before-after-4.jpg
│       ├── before-after-5.jpg
│       └── before-after-6.jpg
└── README.md               # This file
```

## 🚀 Setup Instructions

### 1. Add Your Images

Replace placeholder images with your actual business photos:

**Required Images:**
- `images/logo.png` - Your academy logo (recommended: 200x50px)
- `images/favicon.ico` - Website favicon (16x16px or 32x32px)
- `images/hero-bg.jpg` - Hero section background (1920x1080px)
- `images/academy.jpg` - About section image (800x600px)
- `images/icons/nanoplastia.png` - Nanoplastia icon (100x100px)
- `images/icons/hair-botox.png` - Hair Botox icon (100x100px)
- `images/treatments/` - Treatment service images (800x600px each)
- `images/gallery/` - Before/after transformation images (600x600px each)

### 2. Customize Content

Edit `index.html` to update:
- Course dates (search for "Upcoming Dates")
- Pricing (if different from £549/£599)
- Location details
- Any business-specific information

### 3. Test Locally

Simply open `index.html` in a web browser to test the website locally.

**Or use a local server:**
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

### 4. Deploy

**Option 1: Netlify (Recommended)**
1. Create account at netlify.com
2. Drag and drop your project folder
3. Done! Your site is live

**Option 2: GitHub Pages**
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages in settings
4. Your site will be at `username.github.io/repo-name`

**Option 3: Traditional Hosting**
1. Upload all files via FTP to your hosting provider
2. Ensure `index.html` is in the root directory

## 🎨 Customization

### Colors

Edit `css/styles.css` to change the color scheme:

```css
:root {
    --primary-color: #8B4513;      /* Rich Brown */
    --secondary-color: #D4AF37;    /* Gold */
    --accent-color: #2C1810;       /* Dark Brown */
    --light-color: #F5F5DC;        /* Beige */
}
```

### Fonts

Current fonts:
- **Headings**: Playfair Display (elegant serif)
- **Body**: Inter (modern sans-serif)

To change, edit the Google Fonts import in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

### Course Dates

Update upcoming dates in `index.html` (search for "Upcoming Dates") and in `js/chatbot.js` (search for "handleDateInquiry").

## 📱 Contact Integration

### WhatsApp

The website uses WhatsApp for booking confirmations. The number is currently set to:
**+44 7366 329248**

To change, search and replace this number in:
- `index.html` (WhatsApp buttons)
- `js/script.js` (booking forms)
- `js/chatbot.js` (chatbot contact info)

### Email

Current email: **floractiveeurope@gmail.com**

Update in:
- `index.html` (contact section)
- `js/chatbot.js` (contact info)

## 🤖 Chatbot Customization

The chatbot is currently FAQ-based with pre-programmed responses. To customize:

1. Edit `js/chatbot.js`
2. Modify response messages in the `handle*Inquiry()` methods
3. Add new keywords in the `processMessage()` method

### Upgrading to Real AI

For production AI chatbot (Gemini API integration):

1. Set up Cloudflare Worker (or similar backend)
2. Connect to Gemini API
3. Replace FAQ logic in `chatbot.js` with API calls
4. See implementation plan for detailed instructions

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📊 Analytics (Optional)

To add Google Analytics:

1. Get your GA4 tracking ID
2. Add this code before `</head>` in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🎯 SEO Tips

1. **Submit to Google Search Console**
2. **Create Google My Business listing**
3. **Add structured data** (already included in HTML)
4. **Optimize images** (compress before uploading)
5. **Get backlinks** from beauty industry sites

## 📞 Support

For technical support or customization requests:
- Email: floractiveeurope@gmail.com
- WhatsApp: +44 7366 329248

## 📄 License

© 2026 Hair Botox Birmingham - Floractive Training. All rights reserved.

---

**Built with ❤️ by Cogniq AI**
