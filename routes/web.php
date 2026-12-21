<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'home')->name('home');

// Endereços amigáveis: /quiz, /sessao, /elas, /produtos abrem a tela certa
Route::get('/{tela}', fn (string $tela) => redirect('/#' . $tela))
    ->whereIn('tela', array_diff(config('site.telas'), ['inicio']));
