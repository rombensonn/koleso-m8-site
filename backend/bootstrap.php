<?php

declare(strict_types=1);

$localConfig = __DIR__ . '/config/env.php';
$exampleConfig = __DIR__ . '/config/env.example.php';
$appConfig = [];

if (is_file($localConfig)) {
    $appConfig = require $localConfig;
} elseif (is_file($exampleConfig)) {
    $appConfig = require $exampleConfig;
}

if (!is_array($appConfig)) {
    $appConfig = [];
}

function config_value(string $key, string $default = ''): string
{
    global $appConfig;

    $value = $appConfig[$key] ?? getenv($key);

    if (!is_string($value) || $value === '') {
        return $default;
    }

    return $value;
}

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigin = rtrim(config_value('CORS_ALLOWED_ORIGIN'), '/');

if ($origin !== '') {
    header('Vary: Origin');

    if ($allowedOrigin !== '' && rtrim($origin, '/') === $allowedOrigin) {
        header('Access-Control-Allow-Origin: ' . $origin);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/validators.php';
require_once __DIR__ . '/mailer.php';
require_once __DIR__ . '/telegram.php';
