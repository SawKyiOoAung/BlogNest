<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Remove is_premium column
            if(Schema::hasColumn('users', 'is_premium')) {
                $table->dropColumn('is_premium');
            }

            // Add New wallet columns
            if(!Schema::hasColumn('users', 'credits')) {
                $table->integer('credits')->default(0)->after('role_id');
            }
            if(!Schema::hasColumn('users', 'earings')) {
                $table->integer('earings')->default(0)->after('credits');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['credits', 'earings']);

            $talbe->boolean('is_premium')->default(false)->after('role_id');
        });
    }
};
