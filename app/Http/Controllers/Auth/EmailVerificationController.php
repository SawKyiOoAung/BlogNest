<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Mail;
use App\Mail\VerificationMail;
use Illuminate\Http\RedirectResponse;
use App\Models\User;

class EmailVerificationController extends Controller
{
    public function notice() : Response
    {
        return Inertia::render('auth/verify-email', [
            'status' => session('status'),
        ]);
    }

    public function resend(Request $request) : RedirectResponse
    {
        $user = $request->user();

        $token = bin2hex(random_bytes(32));

        Cache::put(
            'custom_verification_token_' . $user->id,
            $token,
            now()->addMinutes(60)
        );

        $verificationUrl = url('/custom-verify/' . $user->id . '?token=' . $token);

        Mail::to($user->email)->send(new VerificationMail($verificationUrl));

        return redirect()->route('custom.verification.notice')->with('status', 'Verification-link-sent');
    }

    public function verify(Request $request, string $id): RedirectResponse
    {
        $user = User::findOrFail($id);

        $tokenFromUrl = $request->query('token');

        $cachedToken = Cache::get('custom_verification_token_' . $id);

         if (! $tokenFromUrl || ! $cachedToken || ! hash_equals($cachedToken, $tokenFromUrl)) {
        abort(403, 'This verification link is invalid or has expired.');
        }

        Cache::forget('custom_verification_token_' . $id);

        $user->email_verified_at = now();
        $user->save();

        return redirect()->route('home')->with('status', 'email-verified');
    }
}
