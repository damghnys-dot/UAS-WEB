<?php

namespace App\Models;

use App\Enums\ItemCondition;
use App\Enums\LoanStatus;
use Database\Factories\ItemFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Query\Builder as QueryBuilder;
use Illuminate\Support\Facades\DB;

#[Fillable(['category_id', 'code', 'name', 'description', 'location', 'stock', 'condition'])]
class Item extends Model
{
    /** @use HasFactory<ItemFactory> */
    use HasFactory;

    protected function casts(): array
    {
        return [
            'stock' => 'integer',
            'condition' => ItemCondition::class,
            'borrowed' => 'integer',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function loans(): BelongsToMany
    {
        return $this->belongsToMany(Loan::class)->withPivot('quantity');
    }

    /**
     * Menambahkan kolom virtual "borrowed": jumlah unit yang sedang dipinjam.
     */
    public function scopeWithBorrowed(Builder $query): void
    {
        $query->addSelect(['borrowed' => self::borrowedQuery()]);
    }

    /**
     * Hanya alat yang masih punya unit tersedia dan layak dipinjam.
     */
    public function scopeAvailable(Builder $query): void
    {
        $query->where('condition', '!=', ItemCondition::Broken)
            ->where('stock', '>', self::borrowedQuery());
    }

    /**
     * Jumlah unit yang sedang dipinjam per alat. Memakai locking read agar
     * selalu membaca data terbaru, bukan snapshot transaksi.
     *
     * @return array<int, int>
     */
    public static function borrowedQuantities(array $itemIds): array
    {
        return DB::table('item_loan')
            ->join('loans', 'loans.id', '=', 'item_loan.loan_id')
            ->whereIn('item_loan.item_id', $itemIds)
            ->where('loans.status', LoanStatus::Approved->value)
            ->sharedLock()
            ->get(['item_loan.item_id', 'item_loan.quantity'])
            ->groupBy('item_id')
            ->map(fn ($rows) => (int) $rows->sum('quantity'))
            ->all();
    }

    private static function borrowedQuery(): QueryBuilder
    {
        return DB::table('item_loan')
            ->join('loans', 'loans.id', '=', 'item_loan.loan_id')
            ->whereColumn('item_loan.item_id', 'items.id')
            ->where('loans.status', LoanStatus::Approved->value)
            ->selectRaw('COALESCE(SUM(item_loan.quantity), 0)');
    }
}
