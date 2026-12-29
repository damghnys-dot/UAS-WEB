<?php

namespace App\Enums;

enum ItemCondition: string
{
    case Good = 'good';
    case MinorDamage = 'minor_damage';
    case Broken = 'broken';

    public function label(): string
    {
        return match ($this) {
            self::Good => 'Baik',
            self::MinorDamage => 'Rusak ringan',
            self::Broken => 'Rusak berat',
        };
    }
}
