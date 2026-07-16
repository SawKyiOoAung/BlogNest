<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class PlanSeeder extends Seeder
{
    public function run(): void
    {
        Schema::disableForeignKeyConstraints();
        DB::table('plans')->truncate();

        DB::table('plans')->insert([
            [
                'name' => 'Starter Pack',
                'slug' => 'starter-pack',
                'price' => 1.99,
                'credits_awarded' => 100,
                'features' => json_encode([
                    'Unlocks ~10 premium articles',
                    'Credits never expire',
                ]),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Value Pack',
                'slug' => 'value-pack',
                'price' => 4.99,
                'credits_awarded' => 275,
                'features' => json_encode([
                    'Unlocks ~27 premium articles',
                    'Credits never expire',
                    'Includes 25 free bonus credits',
                ]),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Pro Pack',
                'slug' => 'pro-pack',
                'price' => 9.99,
                'credits_awarded' => 600,
                'features' => json_encode([
                    'Unlocks ~60 premium articles',
                    'Credits never expire',
                    'Includes 100 free bonus credits',
                ]),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Elite Pack',
                'slug' => 'elite-pack',
                'price' => 19.99,
                'credits_awarded' => 1300,
                'features' => json_encode([
                    'Unlocks ~130 premium articles',
                    'Credits never expire',
                    'Includes 300 free bonus credits',
                ]),
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        Schema::enableForeignKeyConstraints();
    }
}