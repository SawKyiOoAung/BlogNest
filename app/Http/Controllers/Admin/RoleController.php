<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Role;
use App\Http\Requests\StoreRoleRequest;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $roles = Role::where('deleted_at', null)->get();
        return Inertia::render('dashboard/roles/index', [
            'roles' => $roles
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // modal
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreRoleRequest $request)
    {
        // dd($request->name);

        $role = Role::create([
            'name' => $request->name,
        ]);

        return redirect()->route('roles.index')->with('success', '✅ Role created successfully')->with('flash_id', uniqid());
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        // dd($id);
        $role = Role::findOrFail($id);
        return Inertia::render('admin/roles/edit', [
            'role' => $role,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $role = Role::findOrFail($id);
        $role->update([
            'name' => $request->name,
        ]);

        return redirect()
            ->route('roles.index')
            ->with('success', '✅ Role updated successfully')->with('flash_id', uniqid());
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        // dd($id);
        $role = Role::findOrFail($id);
        $role->delete();

        return redirect()
            ->route('roles.index')
            ->with('success', '✅ You have successfully deleted.');
    }
}
