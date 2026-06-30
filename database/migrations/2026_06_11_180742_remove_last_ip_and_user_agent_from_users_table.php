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
            $table->dropColumn(['last_ip', 'last_user_agent', 'country', 'device']);
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('last_ip', 45)->nullable()->after('remember_token');
            $table->text('last_user_agent')->nullable()->after('last_ip');
            $table->string('country')->nullable()->after('last_user_agent');
            $table->string('device')->nullable()->after('country');
        });
    }
};
