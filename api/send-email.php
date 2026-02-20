<?php
/**
 * SMTP Email Script for ACE Destinations
 * Handles sending emails via SMTP
 */

// Set error handler to catch all errors
register_shutdown_function(function() {
    $error = error_get_last();
    if ($error !== NULL && in_array($error['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR])) {
        @header('Content-Type: application/json');
        @http_response_code(500);
        echo json_encode([
            'error' => 'Fatal PHP Error',
            'message' => $error['message'],
            'file' => basename($error['file']),
            'line' => $error['line'],
            'type' => $error['type']
        ], JSON_PRETTY_PRINT);
    }
});

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Error handling - log errors but don't display them (for security)
ini_set('display_errors', 0);
ini_set('log_errors', 1);
error_reporting(E_ALL);

// SMTP Configuration
define('SMTP_HOST', 'ace-destinations.visech.com');
define('SMTP_PORT', 465);
define('SMTP_USERNAME', 'noreply@ace-destinations.visech.com');
define('SMTP_PASSWORD', 'Amy6986177#');
define('SMTP_FROM_EMAIL', 'noreply@ace-destinations.visech.com');
define('SMTP_FROM_NAME', 'ACE Destinations');
define('SMTP_TO_EMAIL', 'info@ace-destinations.com');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get JSON input
$rawInput = file_get_contents('php://input');
$input = json_decode($rawInput, true);

// Check for JSON decode errors
if (json_last_error() !== JSON_ERROR_NONE) {
    // If JSON decode failed, try form data
    $input = $_POST;
    
    // Log the issue for debugging
    if (empty($input)) {
        http_response_code(400);
        echo json_encode([
            'error' => 'Invalid request data',
            'json_error' => json_last_error_msg(),
            'raw_input_preview' => substr($rawInput, 0, 200)
        ]);
        exit;
    }
}

if (!$input || !is_array($input)) {
    http_response_code(400);
    echo json_encode([
        'error' => 'Invalid request data',
        'input_type' => gettype($input),
        'json_error' => json_last_error_msg()
    ]);
    exit;
}

$to = isset($input['to']) && !empty($input['to']) ? $input['to'] : SMTP_TO_EMAIL;
$subject = isset($input['subject']) && !empty($input['subject']) ? $input['subject'] : 'New Contact from ACE Destinations';
$message = isset($input['message']) && !empty($input['message']) ? $input['message'] : 'No message provided';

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

// Try to load PHPMailer
$phpmailerAvailable = false;
$mail = null;

// First, try to load the autoloader
if (file_exists(__DIR__ . '/vendor/autoload.php')) {
    try {
        require_once __DIR__ . '/vendor/autoload.php';
        // Now check if the class exists after loading autoloader
        if (class_exists('PHPMailer\PHPMailer\PHPMailer')) {
            $phpmailerAvailable = true;
            try {
                $mail = new PHPMailer\PHPMailer\PHPMailer(true);
            } catch (Exception $e) {
                http_response_code(500);
                echo json_encode([
                    'error' => 'Failed to initialize PHPMailer',
                    'details' => $e->getMessage()
                ]);
                exit;
            }
        }
    } catch (Exception $e) {
        // Autoloader exists but failed to load
        error_log('PHPMailer autoloader failed: ' . $e->getMessage());
    }
}

// Use PHPMailer if available, otherwise use mail()
if ($phpmailerAvailable && $mail !== null) {
    
    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host = SMTP_HOST;
        $mail->SMTPAuth = true;
        $mail->Username = SMTP_USERNAME;
        $mail->Password = SMTP_PASSWORD;
        // Port 465 uses SSL, port 587 uses STARTTLS
        $mail->SMTPSecure = 'ssl'; // SSL for port 465
        $mail->Port = SMTP_PORT;
        
        // SMTP Options for SSL/TLS
        $mail->SMTPOptions = array(
            'ssl' => array(
                'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true
            )
        );
        
        // Additional settings
        $mail->CharSet = 'UTF-8';
        $mail->Encoding = 'base64';
        
        // Enable SMTP debugging (set to 0 for production, 2 for verbose debugging)
        // $mail->SMTPDebug = 2;
        
        // Recipients
        $mail->setFrom(SMTP_FROM_EMAIL, SMTP_FROM_NAME);
        // Clear any existing addresses (method may not exist in older PHPMailer versions)
        if (method_exists($mail, 'clearAddresses')) {
            $mail->clearAddresses();
        }
        $mail->addAddress($to);
        
        // Content
        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body = $htmlMessage;
        $mail->AltBody = strip_tags($message);
        
        // Validate before sending
        if (empty($to) || empty($subject)) {
            throw new Exception('Email address and subject are required');
        }
        
        // Send email
        if (!$mail->send()) {
            throw new Exception('Failed to send email: ' . $mail->ErrorInfo);
        }
        
        echo json_encode([
            'success' => true,
            'message' => 'Email sent successfully'
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        $errorDetails = '';
        if (isset($mail) && is_object($mail)) {
            $errorDetails = $mail->ErrorInfo;
        } else {
            $errorDetails = 'Mail object not initialized';
        }
        
        $errorResponse = [
            'error' => 'Email could not be sent',
            'details' => $errorDetails ?: 'No details available',
            'exception' => $e->getMessage(),
            'exception_type' => get_class($e),
            'file' => basename($e->getFile()),
            'line' => $e->getLine(),
            'trace' => $e->getTraceAsString()
        ];
        
        // Ensure we're outputting valid JSON
        @header('Content-Type: application/json');
        echo json_encode($errorResponse, JSON_PRETTY_PRINT);
        error_log('PHPMailer Error: ' . $e->getMessage() . ' | PHPMailer ErrorInfo: ' . $errorDetails . ' | File: ' . $e->getFile() . ':' . $e->getLine());
    } catch (Error $e) {
        // Catch PHP 7+ Error exceptions
        http_response_code(500);
        echo json_encode([
            'error' => 'Server error occurred',
            'details' => $e->getMessage(),
            'file' => basename($e->getFile()),
            'line' => $e->getLine()
        ]);
        error_log('PHP Error in send-email.php: ' . $e->getMessage());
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
        $lastError = error_get_last();
        echo json_encode([
            'error' => 'Email could not be sent (using mail() function)',
            'php_error' => $lastError ? $lastError['message'] : 'Unknown error',
            'note' => 'PHPMailer not available, using PHP mail() function'
        ], JSON_PRETTY_PRINT);
    }
}
?>

