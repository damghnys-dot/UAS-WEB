<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    private array $payload = [
        'name' => 'Laboran Baru',
        'role' => 'admin',
        'nim' => null,
        'email' => 'laboran@example.com',
        'password' => 'rahasia123',
    ];

    public function test_student_is_forbidden_from_every_user_endpoint(): void
    {
        $student = User::factory()->create();
        Sanctum::actingAs($student);

        $this->getJson('/api/users')->assertForbidden();
        $this->getJson("/api/users/{$student->id}")->assertForbidden();
        $this->postJson('/api/users', $this->payload)->assertForbidden();
        $this->putJson("/api/users/{$student->id}", [...$this->payload, 'role' => 'admin'])->assertForbidden();
        $this->deleteJson("/api/users/{$student->id}")->assertForbidden();
        $this->assertFalse($student->refresh()->isAdmin());
    }

    public function test_admin_can_manage_users(): void
    {
        Sanctum::actingAs(User::factory()->admin()->create());

        $id = $this->postJson('/api/users', $this->payload)->assertCreated()->assertJsonPath('data.role', 'admin')->json('data.id');
        $this->getJson('/api/users?role=admin&search=laboran')->assertOk()->assertJsonPath('meta.total', 1);
        $this->putJson("/api/users/$id", [...$this->payload, 'role' => 'student', 'password' => ''])->assertJsonValidationErrors('nim');
        $this->putJson("/api/users/$id", [...$this->payload, 'role' => 'student', 'nim' => '20241037', 'password' => ''])
            ->assertOk()->assertJsonPath('data.role', 'student');
        // Kata sandi kosong tidak mengubah kata sandi lama.
        $this->postJson('/api/login', ['email' => $this->payload['email'], 'password' => 'rahasia123'])->assertOk();
        $this->deleteJson("/api/users/$id")->assertNoContent();
    }

    public function test_admin_cannot_lock_themselves_out(): void
    {
        $admin = User::factory()->admin()->create();
        Sanctum::actingAs($admin);

        $this->putJson("/api/users/{$admin->id}", [...$this->payload, 'role' => 'student', 'nim' => '20241037'])->assertJsonValidationErrors('role');
        $this->deleteJson("/api/users/{$admin->id}")->assertConflict();
    }

    public function test_user_with_loans_is_protected(): void
    {
        $student = User::factory()->create();
        $student->loans()->create(['purpose' => 'Praktikum', 'loan_date' => today(), 'due_date' => today()]);
        Sanctum::actingAs(User::factory()->admin()->create());

        $this->deleteJson("/api/users/{$student->id}")->assertConflict();
        $this->putJson("/api/users/{$student->id}", $this->payload)->assertJsonValidationErrors('role');
    }

    public function test_password_reset_revokes_old_tokens(): void
    {
        $student = User::factory()->create();
        $student->createToken('web');
        Sanctum::actingAs(User::factory()->admin()->create());

        $this->putJson("/api/users/{$student->id}", ['name' => 'Budi', 'role' => 'student', 'nim' => '20241037', 'email' => $student->email, 'password' => 'katasandibaru'])->assertOk();
        $this->assertSame(0, $student->tokens()->count());
    }
}
