<?php
/**
 * Debug endpoint to see what data is being sent
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

$rawInput = file_get_contents('php://input');
$input = json_decode($rawInput, true);

$debugInfo = [
    'method' => $_SERVER['REQUEST_METHOD'],
    'content_type' => $_SERVER['CONTENT_TYPE'] ?? 'not set',
    'raw_input_length' => strlen($rawInput),
    'raw_input_preview' => substr($rawInput, 0, 500),
    'json_decoded' => $input,
    'json_error' => json_last_error_msg(),
    'post_data' => $_POST,
    'has_to' => isset($input['to']),
    'has_subject' => isset($input['subject']),
    'has_message' => isset($input['message']),
    'to_value' => $input['to'] ?? 'NOT SET',
    'subject_value' => isset($input['subject']) ? substr($input['subject'], 0, 100) : 'NOT SET',
    'message_preview' => isset($input['message']) ? substr($input['message'], 0, 200) : 'NOT SET',
];

echo json_encode($debugInfo, JSON_PRETTY_PRINT);
?>

