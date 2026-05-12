<?php

declare(strict_types=1);

function format_submission_text(array $entry): string
{
    $labels = [
        'name' => 'Имя',
        'phone' => 'Телефон',
        'service' => 'Услуга',
        'message' => 'Комментарий',
        'contactMethod' => 'Способ связи',
        'preferredTime' => 'Удобное время',
        'carBrand' => 'Марка',
        'carModel' => 'Модель',
        'wheelRadius' => 'Радиус колес',
        'comment' => 'Комментарий',
    ];

    $lines = [
        'Новая заявка с сайта Колесо М8',
        'Тип: ' . ($entry['type'] ?? ''),
        'Дата: ' . ($entry['createdAt'] ?? ''),
        'Страница: ' . ($entry['page'] ?? ''),
        '',
    ];

    foreach (($entry['payload'] ?? []) as $key => $value) {
        if ($value === '') {
            continue;
        }

        $lines[] = ($labels[$key] ?? $key) . ': ' . $value;
    }

    return implode("\n", $lines);
}

function send_lead_email(array $entry): bool
{
    $to = config_value('ADMIN_EMAIL');

    if ($to === '' || $to === 'admin@example.com') {
        return false;
    }

    $from = config_value('MAIL_FROM', 'no-reply@koleso-m8.ru');
    $subject = 'Новая заявка Колесо М8: ' . ($entry['type'] ?? 'site');
    $body = format_submission_text($entry);
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'From: Колесо М8 <' . $from . '>',
        'Reply-To: ' . $from,
    ];

    return @mail($to, $subject, $body, implode("\r\n", $headers));
}
