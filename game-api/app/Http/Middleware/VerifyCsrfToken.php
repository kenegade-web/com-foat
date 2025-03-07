<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken as Middleware;

class VerifyCsrfToken extends Middleware
{
    /**
     * The URIs that should be excluded from CSRF verification.
     *
     * @var array<int, string>
     */
    protected $except = [
        //
        // '/event-leaderboard',
        // '/solutions-leaderboard/solutions/single',
        'golfskills-leaderboard/*',
        'solutions-leaderboard/*',
        'health-leaderboard/*',
        'golf-event/*',
        'olympics-2024/*',
        'quest-for-gold/*',
        'quest-dev/*',
        'http://localhost:3000',
        'https://games.renegadecommunications.com',
        'https://games.xcentercentral.com',
        'http://localhost:8000'
    ];
}
