<?php

namespace Database\Factories;

use App\Enums\ItemCondition;
use App\Models\Category;
use App\Models\Item;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Item>
 */
class ItemFactory extends Factory
{
    public function definition(): array
    {
        return [
            'category_id' => Category::factory(),
            'code' => fake()->unique()->bothify('ALT-####'),
            'name' => fake()->words(2, true),
            'description' => fake()->sentence(),
            'location' => 'Rak A1',
            'stock' => 5,
            'condition' => ItemCondition::Good,
        ];
    }
}
