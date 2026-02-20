# ACE Destinations Website

A modern, responsive travel website built with React.js, Firebase, and PHP backend services.

## Features

- **Home Page** - Hero section with featured destinations
- **About Us** - Company information and values
- **Destinations** - Browse destinations by region (Europe, Asia, Middle East, Africa, USA, Island Getaways)
- **Travel Packages** - 12 curated travel packages with filtering
- **Flights & Hotels** - Service information page
- **Gallery** - Image gallery with category filtering
- **Blog** - Travel blog with featured articles
- **Get a Quote** - Contact form with Firebase integration

## Tech Stack

- **Frontend**: React.js 18, React Router, Vite
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage / cPanel FTP (PHP script)
- **Email**: SMTP via PHP script
- **Styling**: CSS with custom gold/black/white color scheme

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Firestore Database
3. Enable Storage (optional, if using Firebase Storage)
4. Copy your Firebase config to `src/config/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
}
```

### 3. Configure PHP Scripts

#### FTP Upload Script (`api/upload-file.php`)

Update the FTP credentials:

```php
define('FTP_SERVER', 'your-ftp-server.com');
define('FTP_USERNAME', 'your-ftp-username');
define('FTP_PASSWORD', 'your-ftp-password');
define('FTP_DIRECTORY', '/public_html/uploads/');
```

#### SMTP Email Script (`api/send-email.php`)

Update the SMTP configuration:

```php
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USERNAME', 'your-email@gmail.com');
define('SMTP_PASSWORD', 'your-app-password');
define('SMTP_FROM_EMAIL', 'your-email@gmail.com');
define('SMTP_FROM_NAME', 'ACE Destinations');
define('SMTP_TO_EMAIL', 'info@ace-destinations.com');
```

**Note**: For Gmail, you'll need to:
1. Enable 2-factor authentication
2. Generate an App Password
3. Use the App Password in `SMTP_PASSWORD`

### 4. Optional: Install PHPMailer

For better email functionality, install PHPMailer:

```bash
cd api
composer require phpmailer/phpmailer
```

### 5. Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### 6. Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Project Structure

```
ace-destination/
├── api/
│   ├── upload-file.php      # FTP file upload handler
│   └── send-email.php        # SMTP email handler
├── src/
│   ├── components/           # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Layout.jsx
│   ├── pages/                # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Destinations.jsx
│   │   ├── TravelPackages.jsx
│   │   ├── FlightsHotels.jsx
│   │   ├── Gallery.jsx
│   │   ├── Blog.jsx
│   │   └── GetQuote.jsx
│   ├── config/
│   │   └── firebase.js       # Firebase configuration
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Color Scheme

The website uses a gold, black, and white color scheme matching the ACE Destinations logo:

- **Gold**: `#D4AF37` (primary)
- **Gold Dark**: `#B8941F` (hover states)
- **Gold Light**: `#E8D5A3` (backgrounds)
- **Black**: `#000000` (text, accents)
- **White**: `#FFFFFF` (backgrounds)

## Deployment

### Deploy React App

1. Build the project: `npm run build`
2. Upload the `dist/` folder contents to your web server
3. Configure your server to serve `index.html` for all routes (SPA routing)

### Deploy PHP Scripts

1. Upload the `api/` folder to your cPanel server
2. Ensure PHP scripts have proper permissions (755)
3. Update FTP and SMTP credentials in the PHP files
4. Test the endpoints

## Firebase Firestore Collections

The app uses the following Firestore collections:

- `quotes` - Stores quote requests from the contact form

## API Endpoints

- `POST /api/upload-file.php` - Upload files to FTP storage
- `POST /api/send-email.php` - Send emails via SMTP

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary software for ACE Destinations.

## Support

For issues or questions, contact: info@ace-destinations.com

# ace-destination
