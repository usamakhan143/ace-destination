<?php
/**
 * FTP File Upload Script for ACE Destinations
 * Handles file uploads to cPanel FTP storage
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// FTP Configuration - Update these with your cPanel FTP credentials
define('FTP_SERVER', 'your-ftp-server.com');
define('FTP_USERNAME', 'your-ftp-username');
define('FTP_PASSWORD', 'your-ftp-password');
define('FTP_DIRECTORY', '/public_html/uploads/'); // Directory on FTP server

// Allowed file types
$allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
$maxFileSize = 5 * 1024 * 1024; // 5MB

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

if (!isset($_FILES['file'])) {
    http_response_code(400);
    echo json_encode(['error' => 'No file uploaded']);
    exit;
}

$file = $_FILES['file'];

// Validate file
if ($file['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['error' => 'File upload error']);
    exit;
}

if ($file['size'] > $maxFileSize) {
    http_response_code(400);
    echo json_encode(['error' => 'File size exceeds 5MB limit']);
    exit;
}

if (!in_array($file['type'], $allowedTypes)) {
    http_response_code(400);
    echo json_encode(['error' => 'File type not allowed']);
    exit;
}

// Generate unique filename
$extension = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = uniqid('ace_', true) . '.' . $extension;
$tempPath = $file['tmp_name'];

// Connect to FTP server
$connId = ftp_connect(FTP_SERVER);
if (!$connId) {
    http_response_code(500);
    echo json_encode(['error' => 'Could not connect to FTP server']);
    exit;
}

// Login to FTP server
$loginResult = ftp_login($connId, FTP_USERNAME, FTP_PASSWORD);
if (!$loginResult) {
    ftp_close($connId);
    http_response_code(500);
    echo json_encode(['error' => 'FTP login failed']);
    exit;
}

// Enable passive mode
ftp_pasv($connId, true);

// Create directory if it doesn't exist
$directories = explode('/', trim(FTP_DIRECTORY, '/'));
$currentPath = '';
foreach ($directories as $dir) {
    if ($dir) {
        $currentPath .= '/' . $dir;
        if (!@ftp_chdir($connId, $currentPath)) {
            ftp_mkdir($connId, $currentPath);
            ftp_chdir($connId, $currentPath);
        }
    }
}

// Upload file
$uploadResult = ftp_put($connId, FTP_DIRECTORY . $filename, $tempPath, FTP_BINARY);

if ($uploadResult) {
    // Get file URL (adjust based on your domain)
    $fileUrl = 'https://your-domain.com/uploads/' . $filename;
    
    ftp_close($connId);
    
    echo json_encode([
        'success' => true,
        'filename' => $filename,
        'url' => $fileUrl,
        'size' => $file['size'],
        'type' => $file['type']
    ]);
} else {
    ftp_close($connId);
    http_response_code(500);
    echo json_encode(['error' => 'File upload failed']);
}
?>

