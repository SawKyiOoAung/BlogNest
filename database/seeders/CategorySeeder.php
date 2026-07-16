<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        DB::table('categories')->insert([
            ['name' => 'Technology', 'slug' => 'technology', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Programming', 'slug' => 'programming', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Web Development', 'slug' => 'web-development', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Mobile Development', 'slug' => 'mobile-development', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Artificial Intelligence', 'slug' => 'artificial-intelligence', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Business', 'slug' => 'business', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Startup', 'slug' => 'startup', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Design', 'slug' => 'design', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Lifestyle', 'slug' => 'lifestyle', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Education', 'slug' => 'education', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}