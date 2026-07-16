<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureEmailVerified
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {

        if(!$request->user()) {
            return $next($request);
        };

        if(is_null($request->user()->email_verified_at)) {
            if($request->expectsJson()) {
                return response()->json(['message'=>'Your email is not verified'], 409);
            }

            return redirect()->route('custom.verification.notice');
        };

        return $next($request);
        
    }
}
