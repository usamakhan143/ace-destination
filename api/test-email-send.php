<?php
/**
 * Test Email Sending Script
 * This will help diagnose the exact error
 */

header('Content-Type: text/html; charset=UTF-8');
error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

echo "<h2>Testing Email Sending</h2>";

$mail = new PHPMailer(true);

try {
    echo "<p>1. PHPMailer initialized ✓</p>";
    
    // Server settings
    $mail->isSMTP();
    $mail->Host = 'ace-destinations.visech.com';
    $mail->SMTPAuth = true;
    $mail->Username = 'noreply@ace-destinations.visech.com';
    $mail->Password = 'Amy6986177#';
    $mail->SMTPSecure = 'ssl';
    $mail->Port = 465;
    
    $mail->SMTPOptions = array(
        'ssl' => array(
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        )
    );
    
    echo "<p>2. SMTP settings configured ✓</p>";
    
    $mail->CharSet = 'UTF-8';
    $mail->Encoding = 'base64';
    
    // Enable debugging
    $mail->SMTPDebug = 2;
    $mail->Debugoutput = function($str, $level) {
        echo "<pre>" . htmlspecialchars($str) . "</pre>";
    };
    
    // Recipients
    $mail->setFrom('noreply@ace-destinations.visech.com', 'ACE Destinations');
    $mail->addAddress('info@ace-destinations.com');
    
    echo "<p>3. Recipients set ✓</p>";
    
    // Content
    $mail->isHTML(true);
    $mail->Subject = 'Test Email from ACE Destinations';
    $mail->Body = '<h1>Test Email</h1><p>This is a test email.</p>';
    $mail->AltBody = 'Test Email - This is a test email.';
    
    echo "<p>4. Email content set ✓</p>";
    echo "<p>5. Attempting to send...</p>";
    
    // Send email
    $result = $mail->send();
    
    if ($result) {
        echo "<h3 style='color: green;'>✓ Email sent successfully!</h3>";
    } else {
        echo "<h3 style='color: red;'>✗ Failed to send email</h3>";
        echo "<p>Error: " . $mail->ErrorInfo . "</p>";
    }
    
} catch (Exception $e) {
    echo "<h3 style='color: red;'>✗ Exception occurred</h3>";
    echo "<p><strong>Message:</strong> " . htmlspecialchars($e->getMessage()) . "</p>";
    echo "<p><strong>PHPMailer Error:</strong> " . htmlspecialchars($mail->ErrorInfo) . "</p>";
    echo "<p><strong>File:</strong> " . $e->getFile() . "</p>";
    echo "<p><strong>Line:</strong> " . $e->getLine() . "</p>";
} catch (Error $e) {
    echo "<h3 style='color: red;'>✗ PHP Error occurred</h3>";
    echo "<p><strong>Message:</strong> " . htmlspecialchars($e->getMessage()) . "</p>";
    echo "<p><strong>File:</strong> " . $e->getFile() . "</p>";
    echo "<p><strong>Line:</strong> " . $e->getLine() . "</p>";
}
?>

