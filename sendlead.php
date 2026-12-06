<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // =========================
    // PROJECT DETAILS
    // =========================
    $project_name   = "Shivneri Nerul";

    // =========================
    // COLLECT FORM DATA
    // =========================
    $name           = isset($_POST['name']) ? trim($_POST['name']) : '';
    $mobile         = isset($_POST['mobile']) ? trim($_POST['mobile']) : '';
    $email          = isset($_POST['email']) && trim($_POST['email']) !== '' ? trim($_POST['email']) : 'Not Provided';
    $form_name      = isset($_POST['form_name']) && trim($_POST['form_name']) !== '' ? trim($_POST['form_name']) : 'Enquiry Form';
    $website        = isset($_POST['website_url']) && !empty($_POST['website_url']) ? trim($_POST['website_url']) : (isset($_SERVER['HTTP_REFERER']) ? $_SERVER['HTTP_REFERER'] : 'Not Available');
    $iso_code       = isset($_POST['iso_code']) ? trim($_POST['iso_code']) : '';
    $mobileExt      = isset($_POST['mobileExt']) ? trim($_POST['mobileExt']) : '';

    // =========================
    // CHATBOT EXTRA FIELDS
    // =========================
    $requirement    = isset($_POST['requirement']) ? trim($_POST['requirement']) : '';
    $configuration  = isset($_POST['configuration']) ? trim($_POST['configuration']) : '';
    $budget         = isset($_POST['budget']) ? trim($_POST['budget']) : '';

    // =========================
    // BASIC VALIDATION
    // =========================
    if(empty($name) || empty($mobile)){
        echo "Please fill required fields.";
        exit;
    }

    // =========================
    // ADMIN EMAIL
    // =========================
    $to = "info@thedomus.in";

    // =========================
    // SUBJECT
    // =========================
    $subject = "[$project_name] New Lead Received - " . $form_name;

    // =========================
    // EMAIL MESSAGE
    // =========================
    $message = "
    <html>
    <head>
        <title>New Lead - $project_name</title>
    </head>
    <body style='font-family: Arial, sans-serif; background:#f7f7f7; padding:20px;'>
        <div style='max-width:700px; background:#ffffff; margin:auto; padding:25px; border-radius:10px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);'>
            <h2 style='margin-top:0; color:#1a1a1a; border-bottom: 2px solid #0d6efd; padding-bottom: 10px;'>
                New Lead: $project_name
            </h2>
            <table cellpadding='10' cellspacing='0' border='1' style='border-collapse: collapse; width: 100%; border-color: #e0e0e0;'>
                <tr style='background:#f1f5f9;'>
                    <td style='width: 35%;'><strong>Project Name</strong></td>
                    <td style='color: #0d6efd; font-weight: bold; font-size: 15px;'>$project_name</td>
                </tr>
                <tr>
                    <td><strong>Name</strong></td>
                    <td>$name</td>
                </tr>
                <tr>
                    <td><strong>Mobile</strong></td>
                    <td>$mobileExt $mobile</td>
                </tr>
                <tr>
                    <td><strong>Email</strong></td>
                    <td>$email</td>
                </tr>
                <tr>
                    <td><strong>Form Name</strong></td>
                    <td>$form_name</td>
                </tr>
                " . (!empty($requirement) ? "<tr><td><strong>Requirement</strong></td><td>$requirement</td></tr>" : "") . "
                " . (!empty($configuration) ? "<tr><td><strong>Configuration</strong></td><td>$configuration</td></tr>" : "") . "
                " . (!empty($budget) ? "<tr><td><strong>Budget</strong></td><td>$budget</td></tr>" : "") . "
                " . (!empty($iso_code) ? "<tr><td><strong>ISO Code</strong></td><td>$iso_code</td></tr>" : "") . "
                <tr>
                    <td><strong>Website URL</strong></td>
                    <td><a href='$website' target='_blank' style='color:#0d6efd;'>$website</a></td>
                </tr>
                <tr>
                    <td><strong>Date</strong></td>
                    <td>" . date("d M Y") . "</td>
                </tr>
                <tr>
                    <td><strong>IP Address</strong></td>
                    <td>" . (isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'N/A') . "</td>
                </tr>
            </table>
        </div>
    </body>
    </html>
    ";

    // =========================
    // EMAIL HEADERS
    // =========================
    $headers  = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $fromHost = !empty($_SERVER['SERVER_NAME']) ? $_SERVER['SERVER_NAME'] : 'directlybydevelopers.com';
    $headers .= "From: Directly By Developers <noreply@" . $fromHost . ">\r\n";
    $headers .= "Reply-To: " . (!empty($email) && $email !== 'Not Provided' ? $email : "info@thedomus.in") . "\r\n";

    // =========================
    // SEND EMAIL
    // =========================
    if(mail($to, $subject, $message, $headers)) {
        if(!empty($_SERVER['HTTP_X_REQUESTED_WITH'])){
            echo "success";
        } else {
            echo "<script>alert('Thank You! Our Team Will Contact You Soon.'); window.location.href='index.html';</script>";
        }
    } else {
        if(!empty($_SERVER['HTTP_X_REQUESTED_WITH'])){
            echo "error";
        } else {
            echo "<script>alert('Something went wrong. Please try again.'); window.history.back();</script>";
        }
    }
} else {
    header('Location:index.html');
    exit();
}
?>