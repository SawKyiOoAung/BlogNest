<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use App\Models\Role;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use Illuminate\Support\Facades\Storage; // for deletion old img for user


class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // $users = User::with('role')->latest()->paginate(5);

        $users = User::with('role')->where('deleted_at', null)->latest()->paginate(5);
        $roles = Role::all();
        return Inertia::render('dashboard/users/index', [
            'users' => $users,
            'roles' => $roles,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/users/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreUserRequest $request)
    {
        // dd($request);
        $profile_image = null;

        if($request->hasFile('profile_image') && $request->File('profile_image')) {
            // dd($request->File('profile_image'));

            $file_name = time().'.'.$request->File('profile_image')->extension();

            $upload = $request->File('profile_image')->storeAs('user_profile_images', $file_name, 'public');

            if($upload) {
                $profile_image = 'storage/user_profile_images/'.$file_name;
            }
            // dd($profile_image);
        }
        // dd($request);
        // $file_name = time().'.'.$request->profile_image->extension();

        // $upload = $request->profile_image->storeAs('user_profile_images', $file_name, 'public');

        // if($upload) {
        //     $profile_image = 'storage/user_profile_images/'.$file_name;
        // }

        // dd($profile_image);
        
        // $profile_image = null;

        // if($request->hasFile('profile_image')) {
        //     $profile_image = $request->file('profile_image');
        //     $profile_image = $profile_image->store('user_profile_images', 'public');
        // }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password),
            'profile_image' => $profile_image,
            'role_id' => 4,
            'is_premium' => 0,
        ]);

        // dd($profile_image);

        return redirect()->route('users.index')->with('success', ' ✅ User created successfully.')->with('flash_id', uniqid());
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        // dd($id);
        $user = User::findOrFail($id);
        // dd($user);
        return Inertia::render('admin/users/edit', [
            'user' => $user,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateUserRequest $request, string $id)
    {
        // dd(
        //     $request->header('content-type'),
        //     $request->all()
        // );
        $user = User::findOrFail($id);

        $profile_image = $user->profile_image; //keep old image by default

        if($request->hasFile('profile_image')) {

            if ($user->profile_image) {
                $oldPath = str_replace('storage/', '', $user->profile_image);
                Storage::disk('public')->delete($oldPath);
            }
            
            $file_name = time().'.'.$request->File('profile_image')->extension();
            $upload = $request->File('profile_image')->storeAs('user_profile_images', $file_name, 'public');

            if($upload) {
                $profile_image = 'storage/user_profile_images/'.$file_name;
            }
        }

        $user->update([
            'name' => $request->name,
            'email' => $request->email,
            // 'password' => $request->password,
            'profile_image' => $profile_image,
            'role_id' => $request->role_id,
            'is_premium' => $request->is_premium,
        ]);

        return redirect()->route('users.index')->with('success', '✅ Updated user successfully.')->with('flash_id', uniqid());
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        // dd($id);
        $user = User::findOrFail($id);
        $user->delete();

        return redirect()
            ->route('users.index')
            ->with('success', 'User has been deleted successfully');
    }
}
