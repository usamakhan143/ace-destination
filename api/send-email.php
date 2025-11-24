<?php
/**
 * SMTP Email Script for ACE Destinations
 * Handles sending emails via SMTP
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// SMTP Configuration - Update these with your SMTP credentials
define('SMTP_HOST', 'smtp.gmail.com'); // or your SMTP server
define('SMTP_PORT', 587);
define('SMTP_USERNAME', 'your-email@gmail.com');
define('SMTP_PASSWORD', 'your-app-password'); // Use app password for Gmail
define('SMTP_FROM_EMAIL', 'your-email@gmail.com');
define('SMTP_FROM_NAME', 'ACE Destinations');
define('SMTP_TO_EMAIL', 'info@acedestinations.com');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    // Fallback to form data
    $input = $_POST;
}

$to = isset($input['to']) ? $input['to'] : SMTP_TO_EMAIL;
$subject = isset($input['subject']) ? $input['subject'] : 'New Contact from ACE Destinations';
$message = isset($input['message']) ? $input['message'] : 'No message provided';

// Validate email
if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid email address']);
    exit;
}

// Create email headers
$headers = [
    'From: ' . SMTP_FROM_NAME . ' <' . SMTP_FROM_EMAIL . '>',
    'Reply-To: ' . SMTP_FROM_EMAIL,
    'X-Mailer: PHP/' . phpversion(),
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8'
];

// Format message as HTML
$htmlMessage = '<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #D4AF37; color: #000; padding: 20px; text-align: center; }
        .content { background: #f9f9f9; padding: 20px; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>ACE Destinations</h1>
        </div>
        <div class="content">
            <pre style="white-space: pre-wrap; font-family: Arial, sans-serif;">' . htmlspecialchars($message) . '</pre>
        </div>
        <div class="footer">
            <p>This email was sent from the ACE Destinations website contact form.</p>
        </div>
    </div>
</body>
</html>';

// Use PHPMailer if available, otherwise use mail()
if (class_exists('PHPMailer\PHPMailer\PHPMailer')) {
    // PHPMailer implementation
    require_once 'vendor/autoload.php';
    
    $mail = new PHPMailer\PHPMailer\PHPMailer(true);
    
    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host = SMTP_HOST;
        $mail->SMTPAuth = true;
        $mail->Username = SMTP_USERNAME;
        $mail->Password = SMTP_PASSWORD;
        $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = SMTP_PORT;
        
        // Recipients
        $mail->setFrom(SMTP_FROM_EMAIL, SMTP_FROM_NAME);
        $mail->addAddress($to);
        
        // Content
        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body = $htmlMessage;
        $mail->AltBody = strip_tags($message);
        
        $mail->send();
        
        echo json_encode([
            'success' => true,
            'message' => 'Email sent successfully'
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'error' => 'Email could not be sent',
            'details' => $mail->ErrorInfo
        ]);
    }
} else {
    // Fallback to mail() function
    $result = mail($to, $subject, $htmlMessage, implode("\r\n", $headers));
    
    if ($result) {
        echo json_encode([
            'success' => true,
            'message' => 'Email sent successfully'
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            'error' => 'Email could not be sent'
        ]);
    }
}
?>

