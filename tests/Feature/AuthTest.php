<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    private array $payload = [
        'name' => 'Andi',
        'nim' => '202410370311099',
        'email' => 'andi@example.com',
        'password' => 'rahasia123',
        'password_confirmation' => 'rahasia123',
    ];

    public function test_registration_creates_student_even_if_admin_role_is_sent(): void
    {
        $this->postJson('/api/register', [...$this->payload, 'role' => 'admin'])
            ->assertCreated()
            ->assertJsonPath('data.user.role', 'student')
            ->assertJsonStructure(['message', 'data' => ['token', 'user']]);
    }

    public function test_registration_rejects_invalid_input(): void
    {
        $this->postJson('/api/register', [...$this->payload, 'nim' => 'abc', 'password_confirmation' => 'beda'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['nim', 'password']);
    }

    public function test_login_logout_and_token_revocation(): void
    {
        $user = User::factory()->create();

        $this->postJson('/api/login', ['email' => $user->email, 'password' => 'salah'])->assertUnauthorized();

        $token = $this->postJson('/api/login', ['email' => $user->email, 'password' => 'password'])
            ->assertOk()
            ->json('data.token');

        $this->withToken($token)->getJson('/api/me')->assertOk()->assertJsonPath('data.id', $user->id);
        $this->withToken($token)->postJson('/api/logout')->assertNoContent();

        $this->app['auth']->forgetGuards();
        $this->withToken($token)->getJson('/api/me')->assertUnauthorized();
    }

    public function test_guest_and_unknown_routes_get_consistent_json_errors(): void
    {
        $this->getJson('/api/me')->assertUnauthorized()->assertExactJson(['message' => 'Silakan login terlebih dahulu.']);
        $this->get('/api/me')->assertUnauthorized()->assertJsonStructure(['message']);
        $this->getJson('/api/tidak-ada')->assertNotFound()->assertExactJson(['message' => 'Data tidak ditemukan.']);
    }
}
