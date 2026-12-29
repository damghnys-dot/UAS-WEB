<?php

namespace App\Models;

use App\Enums\LoanStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

#[Fillable(['purpose', 'loan_date', 'due_date', 'returned_at', 'status', 'admin_note'])]
class Loan extends Model
{
    protected $attributes = [
        'status' => LoanStatus::Pending->value,
    ];

    protected function casts(): array
    {
        return [
            'loan_date' => 'date:Y-m-d',
            'due_date' => 'date:Y-m-d',
            'returned_at' => 'datetime',
            'status' => LoanStatus::class,
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): BelongsToMany
    {
        return $this->belongsToMany(Item::class)->withPivot('quantity');
    }

    /**
     * Admin melihat semua peminjaman, mahasiswa hanya miliknya sendiri.
     */
    public function scopeVisibleTo(Builder $query, User $user): void
    {
        if (! $user->isAdmin()) {
            $query->where('user_id', $user->id);
        }
    }

    public function scopeOverdue(Builder $query): void
    {
        $query->where('status', LoanStatus::Approved)
            ->whereDate('due_date', '<', today());
    }

    public function isOverdue(): bool
    {
        return $this->status === LoanStatus::Approved && $this->due_date->lt(today());
    }
}
