<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Here you may configure your settings for cross-origin resource sharing
    | or "CORS". This determines what cross-origin operations may execute
    | in web browsers. You are free to adjust these settings as needed.
    |
    | To learn more: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
    |
    */

    'paths' => ['game-api/public/event-leaderboard','/game-api/public/*','api/*', 'game-api/public/sanctum/csrf-cookie', '/game-api/public/leaderboard', '/leaderboard','/holiday-leaderboard', '/token','/game-api/public/', ],

    'allowed_methods' => ['GET', 'POST','OPTION'],

    'allowed_origins' => ['localhost:3000','*'],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => false,

];
