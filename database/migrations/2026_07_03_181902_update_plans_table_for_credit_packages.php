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
        Schema::table('plans', function (Blueprint $table) {
            if(Schema::hasColumn('plans','duration_in_days')) {
                $table->dropColumn('duration_in_days');
            }

            if(!Schema::hasColumn('plans', 'credits_awarded')) {
                $table->integer('credits_awarded')->after('price');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('plans', function (Blueprint $table) {
            if(Schema::hasColumn('plans','credits_awarded')) {
                $table->dropColumn('credits_awarded');
            }

            if(!Schema::hasColumn('plans', 'duration_in_days')) {
                $table->interger('duration_in_days')->after('price');
            }
        });
    }
};
