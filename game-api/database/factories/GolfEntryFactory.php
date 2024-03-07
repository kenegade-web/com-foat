<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use App\Models\GolfEntry;

class GolfEntryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array
     */
    protected $model = GolfEntry::class;
    public function definition()
    {
        return [
            'display_name' => $this->faker->name(),
            'event_id' => 'back_nine_tpc',
            'email' => $this->faker->unique()->safeEmail(),
            'score' => $this->faker->numberBetween($min = -27, $max = 0),
            'hole' => $this->faker->numberBetween($min = 10, $max = 18)
        ];
    }

}
