<?php

namespace App\Http\Requests;

use App\Enums\LoanStatus;
use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\Validator;

class UserRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->route('user');

        return $user
            ? $this->user()->can('update', $user)
            : $this->user()->can('create', User::class);
    }

    public function rules(): array
    {
        $user = $this->route('user');

        return [
            'name' => ['required', 'string', 'max:255'],
            'role' => ['required', Rule::enum(UserRole::class)],
            'nim' => ['nullable', 'required_if:role,student', 'string', 'regex:/^[0-9]{8,20}$/', Rule::unique('users')->ignore($user)],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users')->ignore($user)],
            // Saat mengubah akun, kata sandi kosong berarti tidak diganti.
            'password' => [$user ? 'nullable' : 'required', 'string', Password::min(8)],
        ];
    }

    public function after(): array
    {
        return [function (Validator $validator): void {
            $user = $this->route('user');

            if (! $user || $validator->errors()->has('role') || $this->input('role') === $user->role->value) {
                return;
            }

            if ($user->is($this->user())) {
                // Menjamin selalu ada minimal satu admin.
                $validator->errors()->add('role', 'Anda tidak dapat mengubah peran akun sendiri.');
            } elseif ($user->loans()->whereIn('status', [LoanStatus::Pending, LoanStatus::Approved])->exists()) {
                $validator->errors()->add('role', 'Peran tidak dapat diubah selama pengguna masih memiliki peminjaman berjalan.');
            }
        }];
    }

    public function messages(): array
    {
        return [
            'nim.regex' => 'NIM harus berupa 8–20 digit angka.',
            'nim.required_if' => 'NIM wajib diisi untuk mahasiswa.',
        ];
    }
}
