<?php

use App\Http\Controllers\Admin\ContactController as AdminContactController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\Settings\ProfileController as AdminProfileController;
use App\Http\Controllers\Admin\Settings\SecurityController as AdminSecurityController;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\PromptTypesController;
use App\Http\Controllers\PromptsController;
use App\Http\Controllers\SocialiteController;
use Illuminate\Auth\Middleware\RequirePassword;
use Illuminate\Support\Facades\Route;

// that route for storage link using on cpanel
Route::get('/storage-link', function () {
    $targeted_folder = storage_path('app/public');
    $linkUpFolder = $_SERVER['DOCUMENT_ROOT'] . '/storage';
    symlink($targeted_folder, $linkUpFolder);
});

Route::inertia('/', 'welcome')->name('home');

Route::inertia('/contact', 'contact')->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');

Route::middleware('guest')->group(function () {
    Route::get('auth/google', [SocialiteController::class, 'redirectToGoogle'])->name('google.redirect');
    Route::get('auth/google/callback', [SocialiteController::class, 'handleGoogleCallback'])->name('google.callback');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::get('prompts', [PromptsController::class, 'index'])->name('prompts.index');
    Route::get('prompts/add', [PromptsController::class, 'create'])->name('prompts.add');
    Route::post('prompts', [PromptsController::class, 'store'])->name('prompts.store');
    Route::post('prompts/{id}', [PromptsController::class, 'update'])->name('prompts.update');
    Route::post('prompts/{id}/extra-prompt', [PromptsController::class, 'addExtraPrompt'])->name('prompts.extra-prompt');
    Route::get('prompts/{id}/delete', [PromptsController::class, 'destroy'])->name('prompts.destroy');

    Route::get('prompt-types', [PromptTypesController::class, 'index'])->name('prompt-types.index');
    Route::post('prompt-types', [PromptTypesController::class, 'store'])->name('prompt-types.store');
    Route::post('prompt-types/{id}', [PromptTypesController::class, 'update'])->name('prompt-types.update');
    Route::get('prompt-types/{id}/delete', [PromptTypesController::class, 'destroy'])->name('prompt-types.destroy');
});

Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->group(function () {
    Route::get('dashboard', [AdminDashboardController::class, 'index'])->name('admin.dashboard');

    Route::redirect('settings', '/admin/settings/profile');

    Route::get('settings/profile', [AdminProfileController::class, 'edit'])->name('admin.profile.edit');
    Route::post('settings/profile', [AdminProfileController::class, 'update'])->name('admin.profile.update');
    Route::get('settings/profile/delete', [AdminProfileController::class, 'destroy'])->name('admin.profile.destroy');

    Route::get('settings/security', [AdminSecurityController::class, 'edit'])
        ->middleware(RequirePassword::class)
        ->name('admin.security.edit');

    Route::post('settings/password', [AdminSecurityController::class, 'update'])
        ->middleware('throttle:6,1')
        ->name('admin.password.update');

    Route::inertia('settings/appearance', 'admin/settings/appearance')->name('admin.appearance.edit');

    Route::get('users', [AdminUserController::class, 'index'])->name('admin.users.index');
    Route::get('users/{user}/edit', [AdminUserController::class, 'edit'])->name('admin.users.edit');
    Route::post('users/{id}', [AdminUserController::class, 'update'])->name('admin.users.update');
    Route::get('users/{id}/delete', [AdminUserController::class, 'destroy'])->name('admin.users.destroy');
    Route::get('users/{id}/prompts', [AdminUserController::class, 'prompts'])->name('admin.users.prompts');

    Route::get('contacts', [AdminContactController::class, 'index'])->name('admin.contacts.index');
});

require __DIR__ . '/settings.php';
