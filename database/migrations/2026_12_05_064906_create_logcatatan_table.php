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
        Schema::create('logcatatan', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id')->nullable();
            $table->dateTime('waktu_tanggal')->useCurrent();
            $table->integer('detak_jantung');
            $table->string('tekanan_darah', 50);
            $table->integer('gula_darah');
            $table->decimal('berat_badan', 5, 2);
            $table->string('status', 50)->default('Normal');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('logcatatan');
    }
};
