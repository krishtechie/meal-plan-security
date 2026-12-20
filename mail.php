<?php
// v16: transactional e-mail (verify address, reset password, invite to household). Plain PHP mail(), multipart text + HTML.
// Branding comes from config.php: BRAND_NAME, BRAND_COLOR, BRAND_LOGO (absolute URL), MAIL_FROM, MAIL_REPLY. All optional.
function brand(string $k, string $d): string { return defined($k) && is_string(constant($k)) && constant($k) !== '' ? constant($k) : $d; }
function appUrl(): string {
  if (defined('APP_URL') && APP_URL !== '') return rtrim(APP_URL, '/') . '/';
  $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
  $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
  $dir = rtrim(dirname($_SERVER['SCRIPT_NAME'] ?? '/'), '/');
  return ($https ? 'https' : 'http') . '://' . $host . $dir . '/';
}
function mailFrom(): string { $host = preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? 'localhost'); $host = preg_replace('/:\d+$/', '', $host); return brand('MAIL_FROM', 'noreply@' . $host); }

// Renders the branded shell around a short message with one button.
function emailHtml(string $title, string $intro, string $btnText, string $btnUrl, string $outro = ''): string {
  $name = htmlspecialchars(brand('BRAND_NAME', 'Fitbitly')); $color = brand('BRAND_COLOR', '#FFC928'); if (!preg_match('/^#[0-9a-fA-F]{6}$/', $color)) $color = '#FFC928'; $logo = brand('BRAND_LOGO', appUrl() . 'icon-192.png?v=3');
  $lum = (0.299 * hexdec(substr($color, 1, 2)) + 0.587 * hexdec(substr($color, 3, 2)) + 0.114 * hexdec(substr($color, 5, 2))) / 255; $onColor = $lum > 0.6 ? '#0C0F14' : '#ffffff';   // dark text on a light button, white on a dark one   // version the address: mail clients cache images by URL
  $t = htmlspecialchars($title); $i = nl2br(htmlspecialchars($intro)); $b = htmlspecialchars($btnText); $u = htmlspecialchars($btnUrl); $o = nl2br(htmlspecialchars($outro));
  $host = htmlspecialchars(preg_replace('#^https?://#', '', rtrim(appUrl(), '/')));
  return <<<HTML
<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>$t</title></head>
<body style="margin:0;padding:0;background:#f2f3f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1c1c1e">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2f3f7"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:480px;background:#ffffff;border-radius:20px;overflow:hidden">
<tr><td style="padding:28px 28px 8px"><table role="presentation" cellspacing="0" cellpadding="0"><tr>
<td style="padding-right:12px"><img src="$logo" width="40" height="40" alt="" style="display:block;border-radius:10px"></td>
<td style="font-size:17px;font-weight:700;color:#1c1c1e">$name</td></tr></table></td></tr>
<tr><td style="padding:16px 28px 0;font-size:22px;font-weight:700;line-height:1.3">$t</td></tr>
<tr><td style="padding:12px 28px 0;font-size:16px;line-height:1.55;color:#3a3a3c">$i</td></tr>
<tr><td style="padding:24px 28px 8px"><a href="$u" style="display:inline-block;background:$color;color:$onColor;text-decoration:none;font-size:16px;font-weight:700;padding:14px 26px;border-radius:26px">$b</a></td></tr>
<tr><td style="padding:20px 28px 28px;font-size:14px;line-height:1.55;color:#6e6e73">$o</td></tr>
</table>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:480px"><tr><td style="padding:18px 8px 0;font-size:12px;line-height:1.5;color:#8e8e93;text-align:center">Sent by $name · $host<br>You received this because an account on $name uses this e-mail address. If that was not you, you can ignore this message.</td></tr></table>
</td></tr></table></body></html>
HTML;
}
function sendMail(string $to, string $subject, string $title, string $intro, string $btnText, string $btnUrl, string $outro = ''): bool {
  $name = brand('BRAND_NAME', 'Fitbitly'); $from = mailFrom(); $reply = brand('MAIL_REPLY', $from);
  $host = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
  $text = "$title\n\n$intro\n\n$btnText:\n$btnUrl\n\n$outro\n\n$name, $host";
  $html = emailHtml($title, $intro, $btnText, $btnUrl, $outro);
  $b = 'b' . bin2hex(random_bytes(8));
  $safeName = preg_replace('/[^\w .\-]/u', '', $name);
  // Plain 8-bit parts and ordinary headers: base64 bodies and missing Message-ID/Date are classic spam signals on shared-host relays.
  $headers = "From: $safeName <$from>\r\nReply-To: $reply\r\nDate: " . date('r') . "\r\nMessage-ID: <" . bin2hex(random_bytes(12)) . "@$host>\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"$b\"\r\nX-Mailer: MealPlanner 16.0\r\nAuto-Submitted: auto-generated";
  $body = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n$text\r\n\r\n" .
          "--$b\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n$html\r\n\r\n--$b--";
  if (defined('MAIL_SINK') && MAIL_SINK !== '') { @file_put_contents(MAIL_SINK, json_encode(['to' => $to, 'subject' => $subject, 'url' => $btnUrl, 'html' => $html]) . "\n", FILE_APPEND); return true; }   // test installs: write instead of send
  if (defined('BREVO_API_KEY') && BREVO_API_KEY !== '') { return brevoSend($to, $subject, $text, $html, $name, $from, $reply); }   // transactional API instead of the host's relay
  return @mail($to, $subject, $body, $headers, '-f' . $from);
}
function mailVerify(string $to, string $name, string $token): bool {
  return sendMail($to, 'Confirm your e-mail address', "Hi $name, please confirm your e-mail", "This confirms that $to belongs to you. The link works for 24 hours.", 'Confirm e-mail address', appUrl() . '#verify=' . $token);
}
function mailReset(string $to, string $name, string $token): bool {
  return sendMail($to, 'Your sign-in reset link', "Hi $name, here is your reset link", "You asked for a reset link for your account. Open it to choose a new sign-in. The link works for one hour and once only.", 'Open reset link', appUrl() . '#reset=' . $token, "If you did not ask for this, nothing changes and you can ignore this message.");
}
function mailJoin(string $to, string $name, string $byName, string $household, string $token): bool {
  return sendMail($to, "$byName invited you to join $household on " . brand('BRAND_NAME', 'Fitbitly'), "Hi $name, $byName invited you", "$byName asked you to join the household \"$household\". If you accept, your account moves there with all your logs, weights and targets, and $byName can see and edit them as the household owner. Nothing changes until you accept. The link works for 7 days.", 'Review the invitation', appUrl() . '#joinhh=' . $token, "Not expecting this? Ignore the e-mail and nothing happens.");
}
function mailMoved(string $to, string $name, string $byName, string $oldHousehold): bool {
  return sendMail($to, "You now have your own household on " . brand('BRAND_NAME', 'Fitbitly'), "Hi $name, a change to your household", "$byName moved you out of the household \"$oldHousehold\". Nothing was deleted: your account, logs, weights, targets and photo are all still yours, and you are now the owner of a household of your own. Open the app as usual; your sign-in is unchanged.", 'Open the app', appUrl(), "If you expected to stay together, $byName can invite you back and you can accept with all your data.");
}
function mailInvite(string $to, string $name, string $byName, string $household, string $token): bool {
  return sendMail($to, "$byName invited you to $household on " . brand('BRAND_NAME', 'Fitbitly'), "Hi $name, $byName added you", "$byName added you to the household \"$household\". Open the link to finish setting up your account and start logging meals, water, sleep and weight on your own phone. The link works for 7 days.", 'Finish setting up', appUrl() . '#invite=' . $token, "Your meals and targets are your own; $byName can see them as the household owner.");
}

function mailSignupInvite(string $to, string $name, string $byName, string $link): bool {
  $app = brand('BRAND_NAME', 'Fitbitly'); $hi = $name !== '' ? "Hi $name, " : '';
  return sendMail($to, "$byName invited you to $app", "{$hi}you're invited to $app", "$byName invited you to $app, an app for logging meals, water, sleep, workouts and weight, with targets set for you. Open the link on your phone to create your own account and household. It works once and expires in 14 days.", 'Create my account', $link, "Your data is your own: $byName cannot see your logs.");
}

// Brevo (https://www.brevo.com) transactional e-mail over HTTPS. Set in config.php:
//   define('BREVO_API_KEY', 'xkeysib-...');  define('MAIL_FROM', 'noreply@yourdomain.com');   (the sender must be verified in Brevo)
function brevoSend(string $to, string $subject, string $text, string $html, string $name, string $from, string $reply): bool {
  $payload = json_encode(['sender' => ['name' => $name, 'email' => $from], 'to' => [['email' => $to]], 'replyTo' => ['email' => $reply], 'subject' => $subject, 'htmlContent' => $html, 'textContent' => $text, 'tags' => ['mealplanner']]);
  $url = defined('BREVO_URL') ? BREVO_URL : 'https://api.brevo.com/v3/smtp/email';
  $headers = ['accept: application/json', 'content-type: application/json', 'api-key: ' . BREVO_API_KEY];
  if (function_exists('curl_init')) {
    $ch = curl_init($url); curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $payload, CURLOPT_HTTPHEADER => $headers, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15]);
    $res = curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE); $err = curl_error($ch); curl_close($ch);
  } else {
    $ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => implode("\r\n", $headers), 'content' => $payload, 'timeout' => 15, 'ignore_errors' => true]]);
    $res = @file_get_contents($url, false, $ctx); $code = 0; foreach ($http_response_header ?? [] as $h) { if (preg_match('#^HTTP/\S+\s+(\d+)#', $h, $m)) $code = (int)$m[1]; } $err = $res === false ? 'request failed' : '';
  }
  $okSend = $code >= 200 && $code < 300;
  if (!$okSend) { @file_put_contents(DATA_DIR . '/audit.log', json_encode(['ts' => gmdate('c'), 'action' => 'mail', 'outcome' => 'brevo_failed', 'code' => $code, 'err' => substr((string)($err ?: $res), 0, 200)]) . "\n", FILE_APPEND | LOCK_EX); }
  return $okSend;
}
