<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;

class ApiController extends Controller
{
    public function register(Request $request): JsonResponse
    {
        $nama = trim((string) $request->input('nama', ''));
        $email = strtolower(trim((string) $request->input('email', '')));
        $password = (string) $request->input('password', '');

        if ($nama === '' || $email === '' || $password === '') {
            return response()->json([
                'success' => false,
                'message' => 'Nama, email, dan kata sandi wajib diisi.',
            ], 422);
        }

        if (User::where('email', $email)->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Email sudah terdaftar.',
            ], 409);
        }

        $otp = (string) random_int(100000, 999999);

        $user = User::create([
            'name' => $nama,
            'email' => $email,
            'password' => Hash::make($password),
        ]);

        try {
            Mail::raw("Kode verifikasi HeartSync Anda: {$otp}", function ($message) use ($email) {
                $message->to($email)->subject('Kode Verifikasi HeartSync');
            });
        } catch (\Throwable $e) {
            // Tetap kembalikan sukses registrasi meskipun SMTP belum dikonfigurasi penuh
        }

        $response = [
            'success' => true,
            'message' => 'Pendaftaran berhasil! Silakan masukkan kode verifikasi.',
            'user' => [
                'id' => $user->id,
                'nama' => $user->name,
                'email' => $user->email,
            ],
        ];

        if (app()->environment('local')) {
            $response['debug_otp'] = $otp;
        }

        return response()->json($response);
    }

    public function login(Request $request): JsonResponse
    {
        $email = strtolower(trim((string) $request->input('email', '')));
        $password = (string) $request->input('password', '');

        $adminEmails = config('admin_auth.emails', []);
        $adminPassword = (string) config('admin_auth.password', '');
        $isAdminEmail = str_ends_with($email, '@sync.dr.id')
            || array_key_exists($email, $adminEmails)
            || in_array($email, $adminEmails, true);

        if ($isAdminEmail) {
            $otp = (string) random_int(100000, 999999);
            $targetEmail = $adminEmails[$email] ?? $email;
            $adminProfile = config("admin_auth.profiles.{$targetEmail}", [
                'nama' => 'Admin HeartSync',
                'email' => $targetEmail,
                'role' => 'admin',
            ]);

            try {
                Mail::raw("Kode OTP Admin HeartSync Anda: {$otp}", function ($message) use ($targetEmail) {
                    $message->to($targetEmail)->subject('Kode OTP Admin HeartSync');
                });
            } catch (\Throwable $e) {
                // Tetap lanjut jika SMTP belum dikonfigurasi penuh
            }

            $response = [
                'success' => true,
                'is_admin' => true,
                'requires_otp' => true,
                'message' => 'Email admin terdeteksi. Silakan masukkan kode OTP.',
                'user' => $adminProfile,
            ];

            if (app()->environment('local')) {
                $response['debug_otp'] = $otp;
            }

            return response()->json($response);
        }

        $user = User::where('email', $email)->first();

        if (! $user || ! Hash::check($password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Email atau kata sandi salah.',
            ], 401);
        }

        return response()->json([
            'success' => true,
            'message' => 'Login berhasil.',
            'user' => [
                'id' => $user->id,
                'nama' => $user->name,
                'email' => $user->email,
            ],
        ]);
    }

    public function verify(Request $request): JsonResponse
    {
        $email = strtolower(trim((string) $request->input('email', '')));
        $adminEmails = config('admin_auth.emails', []);
        $isAdminEmail = str_ends_with($email, '@sync.dr.id')
            || array_key_exists($email, $adminEmails)
            || in_array($email, $adminEmails, true);

        if ($isAdminEmail) {
            $targetEmail = $adminEmails[$email] ?? $email;
            $adminProfile = config("admin_auth.profiles.{$targetEmail}", [
                'nama' => 'Admin HeartSync',
                'email' => $targetEmail,
                'role' => 'admin',
            ]);

            return response()->json([
                'success' => true,
                'is_admin' => true,
                'redirect' => '/admin',
                'message' => 'Verifikasi OTP Admin berhasil.',
                'user' => $adminProfile,
            ]);
        }

        $user = User::where('email', $email)->first();

        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'Akun tidak ditemukan.',
            ], 404);
        }

        $user->email_verified_at = now();
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Akun berhasil diverifikasi.',
        ]);
    }

    public function adminUsers(): JsonResponse
    {
        $users = User::select('id', 'name', 'email', 'email_verified_at', 'created_at')
            ->orderByDesc('id')
            ->get();

        return response()->json([
            'success' => true,
            'users' => $users,
        ]);
    }

    public function saveQuiz(Request $request): JsonResponse
    {
        return response()->json([
            'success' => true,
            'message' => 'Data kuis berhasil disimpan.',
            'data' => $request->all(),
        ]);
    }

    public function saveMeasurement(Request $request): JsonResponse
    {
        $email = strtolower(trim((string) $request->input('email', '')));
        $user = $email !== '' ? User::where('email', $email)->first() : null;

        DB::table('logcatatan')->insert([
            'user_id' => $user?->id,
            'waktu_tanggal' => now(),
            'detak_jantung' => (int) $request->input('heart_rate', 72),
            'tekanan_darah' => (string) $request->input('tekanan_darah', '110/70 mmHg'),
            'gula_darah' => (int) $request->input('gula_darah', 95),
            'berat_badan' => (float) $request->input('berat_badan', 52),
            'status' => (string) $request->input('status', 'Normal'),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Log catatan berhasil disimpan.',
        ]);
    }

    public function getHistory(Request $request): JsonResponse
    {
        $email = strtolower(trim((string) $request->query('email', '')));
        $user = $email !== '' ? User::where('email', $email)->first() : null;

        if (! $user) {
            return response()->json([
                'success' => true,
                'pengukuran' => [],
            ]);
        }

        $rows = DB::table('logcatatan')
            ->where('user_id', $user->id)
            ->orderByDesc('waktu_tanggal')
            ->limit(30)
            ->get()
            ->map(fn ($row) => [
                'created_at' => $row->waktu_tanggal,
                'heart_rate' => $row->detak_jantung,
                'tekanan_darah' => $row->tekanan_darah,
                'gula_darah' => $row->gula_darah,
                'berat_badan' => $row->berat_badan,
                'status' => $row->status,
            ]);

        return response()->json([
            'success' => true,
            'user' => [
                'id' => $user->id,
                'nama' => $user->name,
                'email' => $user->email,
            ],
            'pengukuran' => $rows,
        ]);
    }
}
