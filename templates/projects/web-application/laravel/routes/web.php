<?php
declare(strict_types=1);

use Illuminate\Support\Facades\Route;

// Routes nommées systématiquement.
Route::view('/', 'pages.home')->name('home');
