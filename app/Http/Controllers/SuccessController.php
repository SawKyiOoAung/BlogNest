<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * SuccessController — Handles the post-payment success page
 *
 * This controller verifies that the authenticated user has an active subscription
 * before rendering the success page. This is crucial because:
 *
 * 1. Stripe webhook processing may be delayed (usually < 5 seconds, but can take longer)
 * 2. We need to ensure the subscription was actually created in our database
 * 3. We prevent users from accessing the success page without a valid subscription
 *
 * Flow:
 *   1. User completes Stripe Checkout
 *   2. Stripe redirects to /success
 *   3. This controller checks if user has active subscription
 *   4. If yes → render success page with subscription details
 *   5. If no → redirect to pricing page with a message
 */
class SuccessController extends Controller
{
    /**
     * Show the payment success page.
     *
     * @param  Request  $request
     * @return Response|\Illuminate\Http\RedirectResponse
     */
    public function show(Request $request)
    {
        $user = $request->user();

        // Verify user is authenticated
        if (!$user) {
            return redirect()->route('login');
        }

        // Get the user's active subscription
        $subscription = $user->subscriptions()
            ->where('status', 'active')
            ->where(function ($query) {
                // Include non-expired subscriptions and lifetime subscriptions
                $query->where('ends_at', '>', now())
                      ->orWhereNull('ends_at');
            })
            ->latest('starts_at')
            ->first();

        // If no active subscription, redirect to pricing
        // This handles cases where:
        // - Webhook hasn't processed yet (retry after a few seconds)
        // - Subscription creation failed
        // - User manually accessed the URL
        if (!$subscription) {
            return redirect()->route('pricing.index')
                ->with('message', 'Subscription verification in progress. Please refresh the pricing page in a few moments.');
        }

        // Get the plan associated with the subscription
        $plan = $subscription->plan;

        if (!$plan) {
            // Fallback if plan is missing (shouldn't happen, but be safe)
            return redirect()->route('pricing.index')
                ->with('error', 'Subscription plan not found. Please contact support.');
        }

        // Render the success page with subscription and plan data
        return Inertia::render('frontend/success', [
            'subscription' => [
                'plan_id' => $subscription->plan_id,
                'status' => $subscription->status,
                'starts_at' => $subscription->starts_at->format('Y-m-d'),
                'ends_at' => $subscription->ends_at?->format('Y-m-d'),
            ],
            'plan' => [
                'id' => $plan->id,
                'name' => $plan->name,
                'slug' => $plan->slug,
                'price' => $plan->price,
                'duration_in_days' => $plan->duration_in_days,
            ],
        ]);
    }

    /**
     * Optional: Retry subscription verification (for webhook delays)
     *
     * If the user reaches the success page before the webhook processes,
     * they can click a "Verify" button to check again without refreshing.
     *
     * This endpoint returns JSON for a smooth AJAX experience.
     *
     * @param  Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function verify(Request $request)
    {
        $user = $request->user();

        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $subscription = $user->subscriptions()
            ->where('status', 'active')
            ->where(function ($query) {
                $query->where('ends_at', '>', now())
                      ->orWhereNull('ends_at');
            })
            ->latest('starts_at')
            ->first();

        if (!$subscription) {
            return response()->json([
                'verified' => false,
                'message' => 'Subscription not yet confirmed. Please try again in a few moments.',
            ]);
        }

        return response()->json([
            'verified' => true,
            'subscription' => [
                'plan_id' => $subscription->plan_id,
                'status' => $subscription->status,
                'starts_at' => $subscription->starts_at->format('Y-m-d'),
                'ends_at' => $subscription->ends_at?->format('Y-m-d'),
            ],
            'plan' => [
                'id' => $subscription->plan->id,
                'name' => $subscription->plan->name,
                'price' => $subscription->plan->price,
                'duration_in_days' => $subscription->plan->duration_in_days,
            ],
        ]);
    }
}
