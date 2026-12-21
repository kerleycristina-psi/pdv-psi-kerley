<?php

// Dados do site num lugar só: trocar aqui muda o site inteiro.
return [
    'title' => 'Kerley Cristina · Psicóloga clínica',
    'whatsapp' => env('SITE_WHATSAPP', 'https://wa.me/message/DV2VJORNOUM4C1'),
    'instagram' => 'https://www.instagram.com/kerleycristina.psi/',
    'instagram_elas' => 'https://www.instagram.com/elaemsii/',
    // Telas da página (o JS troca entre elas pelo #hash da URL)
    'telas' => ['inicio', 'sessao', 'quiz', 'elas', 'produtos'],
];
