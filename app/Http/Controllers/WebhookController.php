<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Stripe\Webhook;
use Stripe\Exception\SignatureVerificationException;

class WebhookController extends Controller //Controlling data form the checkout session
{
    public function handleStripe(Request $request) {

    $endpointSecret = config('services.stripe.webhook_secret');

    $payload = $request->getContent();
    $sigHeader = $request->header('STRIPE_SIGNATURE');

    $event = Webhook::constructEvent($payload, $sigHeader, $endpointSecret);

    if($event->type == 'checkout.session.completed') {
        $session = $event->data->object;

        // console($session);

        $userId = $session->metadata->user_id;
        $creditsToAward = $session->metadata->credits_to_award;
        $planId = $session->metadata->plan_id;

        DB::table('users')
            ->where('id', $userId)
            ->increment('credits', (int)$creditsToAward);

        DB::table('payments')->insert([
            'user_id'        => $userId,
            'plan_id'        => $planId,
            'amount'         => $session->amount_total / 100, // Stripe uses cents (e.g. 1000 = $10.00)
            'status'         => 'completed',
            'transaction_id' => $session->id, // Storing the unique Stripe Session ID
            'created_at'     => now(),
            'updated_at'     => now(),
        ]);
    }

    return response()->json(['status' => 'success'], 200);    
    }
}
