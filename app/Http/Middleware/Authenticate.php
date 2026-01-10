<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;
use Illuminate\Support\Facades\Auth;
use App\Models\User;

class Authenticate extends Middleware
{
    protected function redirectTo($request)
    {
        if (!Auth::check() && app()->environment('local')) {
            $user = User::first(); // ambil user pertama dari seeder
            if ($user) {
                Auth::login($user);
                return null;
            }
        }

        if (! $request->expectsJson()) {
            return route('login');
        }
    }
}
