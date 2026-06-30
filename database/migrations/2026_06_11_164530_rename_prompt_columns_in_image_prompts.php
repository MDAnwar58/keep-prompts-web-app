<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('image_prompt_collections', function (Blueprint $table) {
            $table->renameColumn('prompt', 'desc');
            $table->renameColumn('extra_prompt', 'extra_desc');
        });
    }

    public function down(): void
    {
        Schema::table('image_prompt_collections', function (Blueprint $table) {
            $table->renameColumn('desc', 'prompt');
            $table->renameColumn('extra_desc', 'extra_prompt');
        });
    }
};
