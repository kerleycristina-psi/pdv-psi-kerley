<?php

// Entrada do Laravel na Vercel: a função PHP repassa tudo para o public/index.php.
//
// Na Vercel só a pasta /tmp aceita gravação, e o runtime PHP não repassa o bloco
// "env" do vercel.json para o PHP. Por isso os ajustes ficam aqui. Uma variável
// criada no painel da Vercel (como a APP_KEY) tem prioridade sobre estes valores.
$padroes = [
    'APP_NAME' => 'Kerley Cristina',
    'APP_ENV' => 'production',
    'APP_DEBUG' => 'false',
    'APP_CONFIG_CACHE' => '/tmp/config.php',
    'APP_EVENTS_CACHE' => '/tmp/events.php',
    'APP_PACKAGES_CACHE' => '/tmp/packages.php',
    'APP_ROUTES_CACHE' => '/tmp/routes.php',
    'APP_SERVICES_CACHE' => '/tmp/services.php',
    'VIEW_COMPILED_PATH' => '/tmp',
    'CACHE_STORE' => 'array',
    'SESSION_DRIVER' => 'cookie',
    'QUEUE_CONNECTION' => 'sync',
    'LOG_CHANNEL' => 'stderr',
    'DB_CONNECTION' => 'sqlite',
    'DB_DATABASE' => ':memory:',
];

foreach ($padroes as $nome => $valor) {
    if (getenv($nome) === false && ! isset($_ENV[$nome]) && ! isset($_SERVER[$nome])) {
        putenv("$nome=$valor");
        $_ENV[$nome] = $_SERVER[$nome] = $valor;
    }
}

require __DIR__ . '/../public/index.php';
