<?php

use App\Http\Controllers\ApiController;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::view('/welcome', 'welcome')->name('welcome');
Route::view('/landing', 'landing')->name('landing');
Route::view('/login', 'login')->name('login');
Route::view('/register', 'register')->name('register');
Route::view('/verify', 'verify')->name('verify');
Route::view('/dashboard', 'dashboard')->name('dashboard');
Route::view('/data', 'data')->name('data');
Route::view('/kesehatan', 'kesehatan')->name('kesehatan');
Route::view('/profil', 'profil')->name('profil');
Route::view('/quiz', 'quiz')->name('quiz');
Route::view('/rekomendasi', 'rekomendasi')->name('rekomendasi');
Route::view('/result', 'result')->name('result');
Route::view('/admin', 'admin')->name('admin');

Route::get('/{page}.html', function (string $page) {
    return redirect('/' . $page);
})->where('page', '[A-Za-z0-9_-]+');

Route::prefix('api')->withoutMiddleware([VerifyCsrfToken::class])->group(function () {
    Route::post('/register.php', [ApiController::class, 'register']);
    Route::post('/login.php', [ApiController::class, 'login']);
    Route::post('/verify.php', [ApiController::class, 'verify']);
    Route::get('/admin_users.php', [ApiController::class, 'adminUsers']);
    Route::post('/save_quiz.php', [ApiController::class, 'saveQuiz']);
    Route::post('/save_measurement.php', [ApiController::class, 'saveMeasurement']);
    Route::get('/get_history.php', [ApiController::class, 'getHistory']);
});
