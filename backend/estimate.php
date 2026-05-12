<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

require_post();
$input = read_json_body();
$entry = create_submission('estimate', $input, [
    'name' => 120,
    'phone' => 32,
    'carBrand' => 120,
    'carModel' => 120,
    'wheelRadius' => 40,
    'service' => 120,
    'comment' => 1000,
    'contactMethod' => 40,
], ['service']);

append_lead($entry);
send_lead_email($entry);
send_telegram_notification($entry);

json_response([
    'success' => true,
    'message' => 'Заявка отправлена',
]);
