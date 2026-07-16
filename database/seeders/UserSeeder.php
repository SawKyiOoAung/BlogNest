<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('users')->insert([
            // 👑 Super Admin
            [
                'name' => 'Saw Kyi Oo Aung',
                'email' => 'kyiooaung45@gmail.com',
                'password' => Hash::make('MgKyi223'),
                'role_id' => 1,
                'is_premium' => true,
                'email_verified_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],

            // 🛠 Admin
            [
                'name' => 'Admin User',
                'email' => 'admin@example.com',
                'password' => Hash::make('password'),
                'role_id' => 2,
                'is_premium' => true,
                'email_verified_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],

            // ✍️ Authors
            [
                'name' => 'Author One',
                'email' => 'author1@example.com',
                'password' => Hash::make('password'),
                'role_id' => 3,
                'is_premium' => false,
                'email_verified_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Author Two',
                'email' => 'author2@example.com',
                'password' => Hash::make('password'),
                'role_id' => 3,
                'is_premium' => true,
                'email_verified_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],

            // 👤 Regular Users (11 more)
            ...collect(range(1, 11))->map(function ($i) {
                return [
                    'name' => "User $i",
                    'email' => "user$i@example.com",
                    'password' => Hash::make('password'),
                    'role_id' => 4,
                    'is_premium' => $i % 2 === 0, // some premium, some not
                    'email_verified_at' => now(),
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
            })->toArray(),
        ]);
    }
}