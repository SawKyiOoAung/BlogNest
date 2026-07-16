<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Blog;
use Illuminate\Support\Facades\Auth;
use Mews\Purifier\Facades\Purifier;
use App\Models\Category;

class ProfileDashboardController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $blogs = Blog::with(['user', 'category'])
                ->where('user_id', Auth::id())
                ->latest()
                ->get();

        // dd($blogs);

        return Inertia::render('frontend/profileDashboard/index',[
            'blogs' => $blogs,
        ]
        );
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = Category::all();
        return Inertia::render('frontend/profileDashboard/create', [
            'categories' => $categories,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request);
        $image = null;
        if($request->hasFile('image') && $request->File('image')) {
            $file_name = time().'.'.$request->File('image')->extension();
            $upload = $request->File('image')->storeAs('blogs', $file_name, 'public');

            if($upload) {
                $image = 'storage/blogs/'.$file_name;
            }
        }

        $sanitizedContent = Purifier::clean($request->content);

        $blog = Blog::create([
            'user_id' => 1,
            'title' => $request->title,
            'slug' => $request->slug,
            'excerpt' => $request->excerpt,
            'image' => $image,
            'content' => $sanitizedContent,
            'status' => $request->status,
            'category_id' => $request->category_id,
        ]);

        return redirect()->route('profileDashboard.index')->with('success', 'New Blog has been created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        dd($id);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $blog = Blog::findOrFail($id);
        $categories = Category::all();

        return Inertia::render('frontend/profileDashboard/edit', [
            'blog' => $blog,
            'categories' => $categories,
        ]);
        // dd($id);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // dd($request);
        $blog = Blog::findOrFail($id);

        $image = $blog->image;

        if($request->hasFile('image')) {
            $file_name = time().'.'.$request->File('image')->extension();
            $upload = $request->File('image')->storeAs('blogs', $file_name, 'public');

            if($upload) {
                $image = 'storage/blogs/'. $file_name;
            }
        }

        $blog->update([
            'user_id' => $request->user_id,
            'title' => $request->title,
            'slug' => $request->slug,
            'excerpt' => $request->excerpt,
            'image' => $image,
            'content' => $request->content,
            'status' => $request->status,
            'category_id' => $request->category_id,
        ]);

        return redirect()
            ->route('blogs.index')
            ->with('success', 'Blog has been updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        // dd($id);
        $blog = Blog::findOrFail($id);
        $blog->delete();

        return redirect()
                ->route('profileDashboard.index')
                ->with('success', 'Blog has been deleted successfully');
    }
}
