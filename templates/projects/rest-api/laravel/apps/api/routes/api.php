<?php
// Routes API versionnées — squelette.
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/health', fn () => response()->json(['status' => 'ok']));
    // TODO: ressources du domaine, protégées par authentification.
});
