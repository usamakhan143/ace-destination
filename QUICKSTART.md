# Quick Start Guide

## 1. Install Dependencies

```bash
npm install
```

## 2. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firestore Database
4. Copy your config to `src/config/firebase.js`

## 3. Configure PHP Scripts

### FTP Upload (`api/upload-file.php`)
- Update FTP server credentials
- Set the upload directory path

### Email (`api/send-email.php`)
- Update SMTP credentials
- For Gmail: Use App Password (not regular password)

## 4. Run Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

## 5. Build for Production

```bash
npm run build
```

Upload the `dist/` folder to your web server.

## Important Notes

- Make sure your web server supports PHP 7.4+
- Configure CORS if API is on different domain
- Test email functionality before going live
- Secure your PHP files (don't expose credentials)

