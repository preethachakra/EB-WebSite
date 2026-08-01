<?php

declare(strict_types=1);

// Where enquiries are delivered.
const RECIPIENT = 'info@echobrains.in';

// Must be a real mailbox on this domain, otherwise shared hosts and receiving
// mail servers will reject the message for failing SPF.
const SENDER = 'noreply@echobrains.in';

header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    echo json_encode(['error' => 'Method not allowed.']);
    exit;
}

$payload = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($payload)) {
    $payload = $_POST;
}

$field = static fn (string $key): string => trim((string) ($payload[$key] ?? ''));

$name    = $field('name');
$email   = $field('email');
$phone   = $field('phone');
$course  = $field('course');
$message = $field('message');

// Bots fill in every field they can find; this one is hidden from real users,
// so anything in it means the submission is automated. Report success so the
// bot has no signal to retry against.
if ($field('website') !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

$errors = [];
if ($name === '') {
    $errors[] = 'Your name is required.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'A valid email address is required.';
}
if (preg_match('/^[0-9+\-\s()]{7,20}$/', $phone) !== 1) {
    $errors[] = 'A valid phone number is required.';
}
if (mb_strlen($message) > 5000) {
    $errors[] = 'Your message is too long.';
}

if ($errors !== []) {
    http_response_code(422);
    echo json_encode(['error' => implode(' ', $errors)]);
    exit;
}

$courseLabels = [
    'java-fullstack'   => 'Full Stack Java',
    'python-fullstack' => 'Full Stack Python',
    'data-science'     => 'Data Science & AI/ML',
    'embedded-systems' => 'Embedded Systems',
    'internship'       => 'Internship Program',
];
$courseLabel = $courseLabels[$course] ?? ($course !== '' ? $course : 'Not specified');

$body = implode("\n", [
    'Name:   ' . $name,
    'Email:  ' . $email,
    'Phone:  ' . $phone,
    'Course: ' . $courseLabel,
    '',
    'Message:',
    $message !== '' ? $message : '(none)',
    '',
    '---',
    'Submitted ' . date('Y-m-d H:i:s T') . ' from ' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown IP'),
]);

// A newline inside a header value would let a sender append headers of their
// own, so collapse them before the name reaches Reply-To.
$replyToName = str_replace(["\r", "\n"], ' ', $name);

$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'From: EchoBrains Website <' . SENDER . '>',
    'Reply-To: ' . $replyToName . ' <' . $email . '>',
]);

$sent = mail(
    RECIPIENT,
    'Website enquiry: ' . $courseLabel,
    $body,
    $headers,
    '-f' . SENDER
);

if (!$sent) {
    http_response_code(502);
    echo json_encode(['error' => 'We could not send your message. Please email us directly at ' . RECIPIENT . '.']);
    exit;
}

echo json_encode(['ok' => true]);
