<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

require_post();
$input = read_json_body();
$entry = create_submission('callback', $input, [
    'phone' => 32,
    'preferredTime' => 160,
]);

append_lead($entry);
send_lead_email($entry);
send_telegram_notification($entry);

json_response([
    'success' => true,
    'message' => 'Заявка отправлена',
]);
