<?php

namespace App\Enums;

enum LoanStatus: string
{
    case Pending = 'pending';
    case Approved = 'approved';
    case Rejected = 'rejected';
    case Returned = 'returned';

    public function label(): string
    {
        return match ($this) {
            self::Pending => 'Menunggu',
            self::Approved => 'Dipinjam',
            self::Rejected => 'Ditolak',
            self::Returned => 'Dikembalikan',
        };
    }

    /**
     * Alur status: pending -> approved/rejected, approved -> returned.
     */
    public function canChangeTo(self $next): bool
    {
        return match ($this) {
            self::Pending => in_array($next, [self::Approved, self::Rejected], true),
            self::Approved => $next === self::Returned,
            self::Rejected, self::Returned => false,
        };
    }
}
