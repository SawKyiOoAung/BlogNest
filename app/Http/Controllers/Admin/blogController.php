<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Http\Requests\StoreBlogRequest;
use App\Models\Blog;
use App\Models\Category;
use Mews\Purifier\Facades\Purifier;
use Illuminate\Support\Facades\Auth;


class blogController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    // public function index()
    // {
    //     // $blogs = Blog::with('category')->with('user')->latest()->paginate(2);
    //     // // dd($blogs);
    //     // return Inertia::render('admin/blogs/index', [
    //     //     'blogs' => $blogs,
    //     // ]);

    //     $blogs = Blog::with('category')->with('user');
    //     // dd($blogs);
    //     return Inertia::render('dashboard/blogs/index', [
    //         'blogs' => $blogs,
    //     ]);
    // }

    public function index(Request $request)
    {
        $status = $request->query('status', 'all');

        $query = Blog::with(['user', 'category'])->where('user_id', Auth::id());

        if($status === 'published') {
            $query->where('status', 'published');
        } elseif ($status === 'draft') {
            $query->where('status', 'draft');
        }

        $blogs = $query->latest()->paginate(5);

        // dd($blogs);

        return Inertia::render('dashboard/blogs/index',[
            'blogs' => $blogs,
            'currentFilter' => $status,
        ]
        );
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = Category::all();
        return Inertia::render('dashboard/blogs/create',[
            'categories' => $categories,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBlogRequest $request)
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

        $credit_cost = 0;
        if((int)$request->is_premium == 1) {
            $credit_cost = 5;
        }

        $blog = Blog::create([
            'user_id' => $request->user_id,
            'title' => $request->title,
            'slug' => $request->slug,
            'excerpt' => $request->excerpt,
            'image' => $image,
            'content' => $sanitizedContent,
            'status' => $request->status,
            'category_id' => $request->category_id,

            'is_premium' => $request->is_premium,
            'credit_cost' => $credit_cost,
        ]);

        return redirect()->route('blogs.index')->with('success', '✅ Blog updated successfully')->with('flash_id', uniqid());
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
        $blog = Blog::findOrFail($id);
        $categories = Category::all();
        return Inertia::render('dashboard/blogs/edit', [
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

        $credit_cost = 0;
        if((int)$request->is_premium == 1) {
            $credit_cost = 5;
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
            
            'is_premium' => $request->is_premium,
            'credit_cost' => $credit_cost,
        ]);

        return redirect()
            ->route('blogs.index')
            ->with('success', '✅ Blog updated successfully')->with('flash_id', uniqid());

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
            ->route('blogs.index')
            ->with('success', 'Blog has been deleted successfully');
    }
}
