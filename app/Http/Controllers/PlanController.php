<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Plan;
use App\Models\User;
use App\Models\Payment;
use App\Models\Subscriptions;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

use Stripe\Stripe;
use Stripe\Checkout\Session;


class PlanController extends Controller
{
    /**
     * Show the pricing page
     *
     * @return \Inertia\Response
     */
    public function index()
    {
        // Fetch all plans from database
        $plans = PLan::orderBy('price', 'asc')->get();

        return Inertia::render('frontend/buyCredits', [
            'plans' => $plans,
        ]);
    }

    public function checkout(Request $request, $slug) {

        $plan = Plan::where('slug', $slug)->first();

        Stripe::setApiKey(config('services.stripe.secret')); // secret key to entering that one-time payment stipe page

        $checkoutSession = Session::create([
            'payment_method_types' => ['card'],
            'line_items' => [[
                'price_data' => [
                    'currency' => 'usd',
                    'product_data' => [
                        'name' => $plan->name,
                        'description' => "Purchase of {$plan->credits_awarded} credits",
                    ],
                'unit_amount' => (int)($plan->price * 100),                   
                ],
            'quantity' => 1,
            ]],
            'mode' => 'payment', //one time payment, not recurring

            // the things we are telling the stripe page session
            // just three questins who is buying, the thing that user is buying with slug or name, the thing that user is getting 
            'metadata' =>  [
                'user_id' => auth()->id(),
                'plan_id' => $plan->id,
                'plan_slug' => $plan->slug,
                'credits_to_award' => $plan->credits_awarded,
            ],

            //the destinations after the purchase session
            'success_url' => url('/payment-success'),
            'cancel_url' => url('/buy-credits'),
            ]);

            return response()->json(['url' => $checkoutSession->url]);
    }

    public function checkPaymentStatus()
    {
        try {
            if (!auth()->check()) {
                return response()->json(['confirmed' => false, 'payment' => null], 401);
            }

            $oneMinuteAgo = date('Y-m-d H:i:s', strtotime('-5 minutes'));

            // Grab the full matching transaction data entry row
            $recentPayment = \Illuminate\Support\Facades\DB::table('payments')
                ->where('user_id', auth()->id())
                ->where('status', 'completed')
                ->where('created_at', '>=', $oneMinuteAgo)
                ->first();

            return response()->json([
                'confirmed' => !is_null($recentPayment),
                'payment'   => $recentPayment
            ]);
            
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error('Payment check failed: ' . $e->getMessage());
            return response()->json(['confirmed' => false, 'payment' => null, 'error' => $e->getMessage()], 500);
        }
    }

    public function paymentSuccess() {
        return Inertia::render('frontend/paymentSuccess');
    }
}
