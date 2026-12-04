<?php
/**
 * Contact form handler — Awtad AlFahd
 * - Validates input and email address
 * - Never uses the visitor's address in "From:" (prevents header injection / spoofing)
 * - Honeypot field "website" blocks simple bots
 * - Returns JSON for the AJAX form, or redirects back for no-JS submits
 */

$to        = 'info@awtadalfahd-ec.com';
$fromEmail = 'no-reply@awtadalfahd-ec.com';   // must be a mailbox on your own domain

$wantsJson = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;

function respond($ok, $code, $msg, $wantsJson) {
    http_response_code($code);
    if ($wantsJson) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'message' => $msg]);
    } else {
        $back = isset($_SERVER['HTTP_REFERER']) ? strtok($_SERVER['HTTP_REFERER'], '?') : 'contact.html';
        header('Location: ' . $back . '?sent=' . ($ok ? '1' : '0'));
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 405, 'Method not allowed', $wantsJson);
}

// Honeypot: real users never fill this hidden field
if (!empty($_POST['website'])) {
    respond(true, 200, 'OK', $wantsJson);
}

$clean = function ($v, $max) {
    $v = trim((string)$v);
    $v = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $v);  // no header injection
    return mb_substr($v, 0, $max);
};

$name    = $clean($_POST['name'] ?? '', 100);
$email   = $clean($_POST['email'] ?? '', 150);
$subject = $clean($_POST['subject'] ?? '', 150);
$message = trim(mb_substr((string)($_POST['message'] ?? ''), 0, 5000));

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 400, 'Invalid input', $wantsJson);
}

$mailSubject = '=?UTF-8?B?' . base64_encode('Website contact: ' . ($subject !== '' ? $subject : $name)) . '?=';
$body  = "Name: $name\nEmail: $email\nSubject: $subject\n\n$message\n";
$headers  = "From: Awtad AlFahd Website <$fromEmail>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $mailSubject, $body, $headers, '-f' . $fromEmail)) {
    respond(true, 200, 'Message sent', $wantsJson);
}
respond(false, 500, 'Failed to send', $wantsJson);
