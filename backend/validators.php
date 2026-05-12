<?php

declare(strict_types=1);

function json_response(array $payload, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function require_post(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        json_response([
            'success' => false,
            'message' => 'Метод не поддерживается',
        ], 405);
    }
}

function read_json_body(): array
{
    $raw = file_get_contents('php://input');

    if ($raw === false || trim($raw) === '') {
        json_response([
            'success' => false,
            'message' => 'Пустой запрос',
        ], 400);
    }

    $data = json_decode($raw, true);

    if (!is_array($data)) {
        json_response([
            'success' => false,
            'message' => 'Некорректный JSON',
        ], 400);
    }

    return $data;
}

function client_ip(): string
{
    $candidates = [
        $_SERVER['HTTP_CF_CONNECTING_IP'] ?? '',
        $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '',
        $_SERVER['REMOTE_ADDR'] ?? 'unknown',
    ];

    foreach ($candidates as $candidate) {
        $ip = trim(explode(',', $candidate)[0]);

        if ($ip !== '') {
            return $ip;
        }
    }

    return 'unknown';
}

function storage_path(string $file): string
{
    $dir = __DIR__ . '/storage';

    if (!is_dir($dir)) {
        mkdir($dir, 0775, true);
    }

    return $dir . '/' . $file;
}

function update_json_file(string $path, array $default, callable $updater): array
{
    $handle = fopen($path, 'c+');

    if ($handle === false) {
        json_response([
            'success' => false,
            'message' => 'Не удалось открыть хранилище заявок',
        ], 500);
    }

    flock($handle, LOCK_EX);
    rewind($handle);
    $contents = stream_get_contents($handle);
    $data = $contents ? json_decode($contents, true) : $default;

    if (!is_array($data)) {
        $data = $default;
    }

    $next = $updater($data);
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($next, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);

    return $next;
}

function check_rate_limit(int $limit = 5, int $windowSeconds = 600): void
{
    $path = storage_path('rate-limit.json');
    $ip = client_ip();
    $now = time();
    $limited = false;

    update_json_file($path, [], function (array $data) use ($ip, $now, $limit, $windowSeconds, &$limited): array {
        foreach ($data as $key => $timestamps) {
            if (!is_array($timestamps)) {
                unset($data[$key]);
                continue;
            }

            $fresh = array_values(array_filter($timestamps, static fn ($timestamp) => is_int($timestamp) && $timestamp > $now - $windowSeconds));

            if ($fresh === []) {
                unset($data[$key]);
            } else {
                $data[$key] = $fresh;
            }
        }

        $records = $data[$ip] ?? [];
        $records = is_array($records) ? array_values(array_filter($records, static fn ($timestamp) => is_int($timestamp) && $timestamp > $now - $windowSeconds)) : [];

        if (count($records) >= $limit) {
            $limited = true;
            $data[$ip] = $records;
            return $data;
        }

        $records[] = $now;
        $data[$ip] = $records;

        return $data;
    });

    if ($limited) {
        json_response([
            'success' => false,
            'message' => 'Слишком много заявок. Попробуйте позже или позвоните в сервис.',
        ], 429);
    }
}

function clean_string(mixed $value, int $maxLength = 500): string
{
    if (!is_string($value)) {
        return '';
    }

    $value = trim(strip_tags($value));
    $value = preg_replace('/\s+/u', ' ', $value) ?? $value;

    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $maxLength);
    }

    return substr($value, 0, $maxLength);
}

function normalize_phone(mixed $value): string
{
    $digits = preg_replace('/\D+/', '', (string) $value) ?? '';

    if (strlen($digits) === 11 && $digits[0] === '8') {
        $digits = '7' . substr($digits, 1);
    }

    if (strlen($digits) === 10) {
        $digits = '7' . $digits;
    }

    return $digits;
}

function validate_phone(mixed $value): string
{
    $digits = normalize_phone($value);

    if (!preg_match('/^7\d{10}$/', $digits)) {
        json_response([
            'success' => false,
            'message' => 'Введите корректный телефон',
        ], 422);
    }

    return '+' . $digits;
}

function validate_consents(array $input): void
{
    if (($input['personalDataConsent'] ?? false) !== true || ($input['privacyPolicyAccepted'] ?? false) !== true) {
        json_response([
            'success' => false,
            'message' => 'Нужно отметить оба обязательных согласия',
        ], 422);
    }
}

function check_form_timing(array $input): void
{
    $honeypot = clean_string($input['honeypot'] ?? '', 100);

    if ($honeypot !== '') {
        json_response([
            'success' => true,
            'message' => 'Заявка отправлена',
        ]);
    }

    $startedAt = $input['startedAt'] ?? 0;

    if (!is_numeric($startedAt)) {
        json_response([
            'success' => false,
            'message' => 'Некорректная форма',
        ], 422);
    }

    $elapsedMs = (int) round(microtime(true) * 1000) - (int) $startedAt;

    if ($elapsedMs < 2500) {
        json_response([
            'success' => false,
            'message' => 'Форма отправлена слишком быстро. Попробуйте еще раз.',
        ], 422);
    }

    if ($elapsedMs > 86400000) {
        json_response([
            'success' => false,
            'message' => 'Форма устарела. Обновите страницу и отправьте заявку заново.',
        ], 422);
    }
}

function create_submission(string $type, array $input, array $fieldMap, array $required = []): array
{
    require_post();
    check_rate_limit();
    check_form_timing($input);
    validate_consents($input);

    $payload = [];
    $payload['phone'] = validate_phone($input['phone'] ?? '');

    foreach ($fieldMap as $field => $maxLength) {
        if ($field === 'phone') {
            continue;
        }

        $payload[$field] = clean_string($input[$field] ?? '', (int) $maxLength);
    }

    foreach ($required as $field) {
        if (($payload[$field] ?? '') === '') {
            json_response([
                'success' => false,
                'message' => 'Заполните обязательные поля',
            ], 422);
        }
    }

    return [
        'id' => bin2hex(random_bytes(8)),
        'type' => $type,
        'createdAt' => date(DATE_ATOM),
        'ip' => client_ip(),
        'userAgent' => clean_string($_SERVER['HTTP_USER_AGENT'] ?? '', 300),
        'page' => clean_string($_SERVER['HTTP_REFERER'] ?? '', 500),
        'payload' => $payload,
    ];
}

function append_lead(array $entry): void
{
    $path = storage_path('leads.json');

    update_json_file($path, [], function (array $data) use ($entry): array {
        if (!array_is_list($data)) {
            $data = [];
        }

        $data[] = $entry;

        if (count($data) > 1000) {
            $data = array_slice($data, -1000);
        }

        return $data;
    });
}
