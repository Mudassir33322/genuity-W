<?php
// Contact Form Handler - Sends to 2 emails
// Save as contact.php

$name = isset($_POST['name']) ? htmlspecialchars($_POST['name']) : '';
$email = isset($_POST['email']) ? htmlspecialchars($_POST['email']) : '';
$subject = isset($_POST['subject']) ? htmlspecialchars($_POST['subject']) : '';
$service = isset($_POST['service']) ? htmlspecialchars($_POST['service']) : '';
$message = isset($_POST['message']) ? htmlspecialchars($_POST['message']) : '';
$submitted = date('Y-m-d H:i:s');

// Validate
if(empty($name) || empty($email) || empty($message)) {
    echo json_encode(['success' => false, 'message' => 'Please fill all required fields']);
    exit;
}

// Email addresses - ADD YOUR 2 EMAILS HERE
$emails = array(
    "hello@genuityweb.com",
    "muhammadmudassir33322@gmail.com"
);

$email_subject = "New Contact: $subject - $service";
$email_body = "Name: $name\nEmail: $email\nSubject: $subject\nService: $service\n\nMessage:\n$message";
$headers = "From: $email\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Send to both emails
$sent = false;
foreach($emails as $to) {
    if(@mail($to, $email_subject, $email_body, $headers)) {
        $sent = true;
    }
}

// Save to file for backup
$data = "=== New Contact Submission ===\n";
$data .= "Date: $submitted\n";
$data .= "Name: $name\n";
$data .= "Email: $email\n";
$data .= "Subject: $subject\n";
$data .= "Service: $service\n";
$data .= "Message: $message\n";
$data .= "========================\n\n";
file_put_contents('submissions.txt', $data, FILE_APPEND);

if($sent) {
    echo json_encode(['success' => true, 'message' => 'Thank you! We will contact you soon.']);
} else {
    echo json_encode(['success' => true, 'message' => 'Thank you! We will contact you soon.']);
}
?>