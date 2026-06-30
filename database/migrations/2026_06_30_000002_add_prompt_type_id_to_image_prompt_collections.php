<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('image_prompt_collections', function (Blueprint $table) {
            $table->unsignedBigInteger('prompt_type_id')
                ->nullable()
                ->index();
        });
    }

    public function down(): void
    {
        Schema::table('image_prompt_collections', function (Blueprint $table) {
            $table->dropIndex(['prompt_type_id']);
            $table->dropColumn('prompt_type_id');
        });
    }
};
