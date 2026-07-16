<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use App\Models\Role;

class DashboardController extends Controller
{
    function index () {
        $user = Auth::user();
        $roles = Role::all();

        return Inertia::render('dashboard/index', [
            'user' => $user,
            'roles' => $roles,
        ]);
    }
}
