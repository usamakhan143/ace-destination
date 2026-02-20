<?php
/**
 * Google Translate API Integration
 * Translates text from one language to another
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET');
header('Access-Control-Allow-Headers: Content-Type');

// Google Translate API Key
define('GOOGLE_TRANSLATE_API_KEY', 'AIzaSyBNYrMyx2OMGBUrYz3CyMwDtj29sGzHhuE');
define('GOOGLE_TRANSLATE_API_URL', 'https://translation.googleapis.com/language/translate/v2');

// Error handling
ini_set('display_errors', 0);
ini_set('log_errors', 1);
error_reporting(E_ALL);

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    $input = $_POST;
}

if (!$input || !is_array($input)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid request data']);
    exit;
}

$text = isset($input['text']) ? $input['text'] : '';
$targetLanguage = isset($input['target']) ? $input['target'] : 'en';
$sourceLanguage = isset($input['source']) ? $input['source'] : 'en';

// Validate input
if (empty($text)) {
    http_response_code(400);
    echo json_encode(['error' => 'Text is required']);
    exit;
}

if ($sourceLanguage === $targetLanguage) {
    // No translation needed
    echo json_encode([
        'success' => true,
        'translatedText' => $text,
        'sourceLanguage' => $sourceLanguage,
        'targetLanguage' => $targetLanguage
    ]);
    exit;
}

// Call Google Translate API
$url = GOOGLE_TRANSLATE_API_URL . '?key=' . GOOGLE_TRANSLATE_API_KEY;

$data = [
    'q' => $text,
    'source' => $sourceLanguage,
    'target' => $targetLanguage,
    'format' => 'text'
];

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Content-Length: ' . strlen(json_encode($data))
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($curlError) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Translation service error',
        'details' => $curlError
    ]);
    exit;
}

if ($httpCode !== 200) {
    http_response_code($httpCode);
    $errorData = json_decode($response, true);
    echo json_encode([
        'error' => 'Translation API error',
        'details' => $errorData['error']['message'] ?? $response
    ]);
    exit;
}

$result = json_decode($response, true);

if (isset($result['data']['translations'][0]['translatedText'])) {
    echo json_encode([
        'success' => true,
        'translatedText' => $result['data']['translations'][0]['translatedText'],
        'sourceLanguage' => $result['data']['translations'][0]['detectedSourceLanguage'] ?? $sourceLanguage,
        'targetLanguage' => $targetLanguage
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'error' => 'Invalid response from translation service',
        'response' => $result
    ]);
}
?>

