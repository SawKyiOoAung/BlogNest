<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\RoleController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\BlogController;
use App\Http\Controllers\FrontendController;
use App\Http\Controllers\PlanController;
use App\Http\Controllers\Controller;
// use App\Http\Controllers\ProfileDashboardController;
// use App\Http\Controllers\SuccessController;
use App\Http\Controllers\WebhookController;
use App\Http\Controllers\Auth\EmailVerificationController;

use App\Http\Controllers\Admin\DashboardController;


Route::get('/', [FrontendController::class, 'index'])->name('home');

// Detail Page
Route::get('/blog/{blog}', [FrontendController::class, 'show'])->name('blog.show');
Route::get('/about}', [FrontendController::class, 'about'])->name('blog.about');
Route::get('/buy-credits', [PlanController::class, 'index'])->name('credits.index');
Route::post('/blog/{blog.id}/unlock', [FrontendController::class, 'unlock'])->middleware(['auth'])->name('blog.unlock');

Route::middleware(['auth'])->group(function () {
    Route::post('/checkout/{slug}', [PlanController::class, 'checkout'])->name('checkout.store'); // the endpoint from the user's button
});

Route::post('/stripe/webhook',[WebhookController::class, 'handleStripe']);

// Payment-Success
Route::get('/payment-success',[PlanController::class, 'paymentSuccess'])->middleware(['auth']);
Route::get('/api/payment-check', [PlanController::class,'checkPaymentStatus'])->middleware(['auth']);


Route::prefix('dashboard')
        ->middleware(['auth', 'custom_verified'])
        ->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('blogs', BlogController::class);
    Route::resource('users', UserController::class);
    Route::resource('roles', RoleController::class);
    Route::resource('categories', CategoryController::class);
});

Route::get('/verify-email', [EmailVerificationController::class, 'notice'])->middleware('auth')->name('custom.verification.notice');
Route::post('/verification/resend', [EmailVerificationController::class, 'resend'])->middleware('auth')->name('custom.verification.resend');
Route::get('/custom-verify/{id}', [EmailVerificationController::class, 'verify'])->name('custom.verification.verify');


require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
