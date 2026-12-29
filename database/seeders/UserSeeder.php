<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Akun uji. Semua memakai kata sandi "password".
     */
    public function run(): void
    {
        $users = [
            ['name' => 'Admin Laboratorium', 'nim' => null, 'email' => 'admin@pinjamlab.test', 'role' => UserRole::Admin],
            ['name' => 'Budi Santoso', 'nim' => '202410370311001', 'email' => 'budi@pinjamlab.test', 'role' => UserRole::Student],
            ['name' => 'Siti Rahma', 'nim' => '202410370311002', 'email' => 'siti@pinjamlab.test', 'role' => UserRole::Student],
        ];

        foreach ($users as $user) {
            (new User)->forceFill([...$user, 'password' => 'password'])->save();
        }
    }
}
