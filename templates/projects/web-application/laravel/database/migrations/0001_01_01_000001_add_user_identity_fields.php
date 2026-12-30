<?php
declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            // email unique = login (contrainte portée par la migration users).
            $table->string('anti_phishing_memo', 120)->nullable();
            $table->string('gender', 40)->nullable(); // optionnel selon l'application
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->dropColumn(['anti_phishing_memo', 'gender']);
        });
    }
};
