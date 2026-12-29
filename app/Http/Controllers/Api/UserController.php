<?php

namespace App\Http\Controllers\Api;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\UserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        Gate::authorize('viewAny', User::class);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'role' => ['nullable', Rule::enum(UserRole::class)],
            'per_page' => ['nullable', 'integer', 'between:1,100'],
        ]);

        $users = User::query()
            ->withCount('loans')
            ->when($filters['search'] ?? null, fn ($query, $search) => $query->whereAny(['name', 'nim', 'email'], 'like', "%{$search}%"))
            ->when($filters['role'] ?? null, fn ($query, $role) => $query->where('role', $role))
            ->orderBy('name')
            ->orderBy('id')
            ->paginate($filters['per_page'] ?? 10);

        return UserResource::collection($users);
    }

    public function store(UserRequest $request): JsonResponse
    {
        $user = new User;
        // forceFill karena "role" sengaja tidak fillable. Isinya sudah divalidasi.
        $user->forceFill($request->validated())->save();

        return (new UserResource($user->loadCount('loans')))
            ->additional(['message' => 'Pengguna berhasil ditambahkan.'])
            ->response()
            ->setStatusCode(201);
    }

    public function show(User $user): UserResource
    {
        Gate::authorize('view', $user);

        return new UserResource($user->loadCount('loans'));
    }

    public function update(UserRequest $request, User $user): UserResource
    {
        $data = $request->validated();
        $passwordChanged = filled($data['password'] ?? null);

        if (! $passwordChanged) {
            unset($data['password']);
        }

        $user->forceFill($data)->save();

        // Kata sandi direset admin: semua sesi lama pengguna itu diakhiri.
        if ($passwordChanged && $user->isNot($request->user())) {
            $user->tokens()->delete();
        }

        return (new UserResource($user->loadCount('loans')))
            ->additional(['message' => 'Pengguna berhasil diperbarui.']);
    }

    public function destroy(Request $request, User $user): Response
    {
        Gate::authorize('delete', $user);

        abort_if($user->is($request->user()), 409, 'Anda tidak dapat menghapus akun sendiri.');
        abort_if($user->loans()->exists(), 409, 'Pengguna memiliki riwayat peminjaman sehingga tidak dapat dihapus.');

        $user->tokens()->delete();
        $user->delete();

        return response()->noContent();
    }
}
