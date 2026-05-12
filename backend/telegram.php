<?php

declare(strict_types=1);

function telegram_escape(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function send_telegram_notification(array $entry): bool
{
    $token = config_value('TELEGRAM_BOT_TOKEN');
    $chatId = config_value('TELEGRAM_CHAT_ID');

    if ($token === '' || $chatId === '') {
        return false;
    }

    $text = '<b>Новая заявка Колесо М8</b>' . "\n";
    $text .= 'Тип: ' . telegram_escape((string) ($entry['type'] ?? '')) . "\n";
    $text .= 'Дата: ' . telegram_escape((string) ($entry['createdAt'] ?? '')) . "\n";

    foreach (($entry['payload'] ?? []) as $key => $value) {
        if ($value === '') {
            continue;
        }

        $text .= telegram_escape((string) $key) . ': ' . telegram_escape((string) $value) . "\n";
    }

    $url = 'https://api.telegram.org/bot' . rawurlencode($token) . '/sendMessage';
    $payload = [
        'chat_id' => $chatId,
        'text' => $text,
        'parse_mode' => 'HTML',
        'disable_web_page_preview' => true,
    ];

    if (function_exists('curl_init')) {
        $curl = curl_init($url);
        curl_setopt_array($curl, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $payload,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 5,
            CURLOPT_TIMEOUT => 8,
        ]);
        $result = curl_exec($curl);
        $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
        curl_close($curl);

        return $result !== false && $status >= 200 && $status < 300;
    }

    $context = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => "Content-Type: application/x-www-form-urlencoded\r\n",
            'content' => http_build_query($payload),
            'timeout' => 8,
        ],
    ]);

    return file_get_contents($url, false, $context) !== false;
}
