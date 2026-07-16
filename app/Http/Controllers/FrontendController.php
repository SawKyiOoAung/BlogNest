<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Blog;
use App\Models\Plan;
use App\Models\Category;
use Inertia\Inertia;
use Laravel\Fortify\Features;


class FrontendController extends Controller
{
    public function index () {
        $featured_post = Blog::with(['user','category'])
                    ->where('status', 'published')
                    ->whereNull('deleted_at')
                    ->latest()
                    ->first();

        $blogs = Blog::with(['user','category'])
                    ->where('status', 'published')
                    ->whereNull('deleted_at')
                    ->latest()
                    ->when($featured_post, fn($q) => $q->where('id', '!=', $featured_post->id))
                    ->paginate(10);
        // dd($blogs);

        $post_cards = Blog::with(['user','category'])
                    ->where('status', 'published')
                    ->whereNull('deleted_at')
                    ->paginate(5);

        $categories = Category::all();

        return Inertia::render('frontend/explore', [
            'featured_post' => $featured_post,
            'blogs' => $blogs,
            'post_cards' => $post_cards,
            'categories' => $categories,
            // 'canRegister' => Features::enabled(Features::registration()),
        ]);
    }

    public function show (Blog $blog) {

        $blog->load(['user', 'category']);

        // 1. A post is FREE (unlocked) by default
        $is_locked = false;

        // 2. If it's a premium post, we immediately lock it...
        if($blog->is_premium == 1) {
            $is_locked = true;
        }

        if ($blog->is_premium == 1) {
        $is_locked = true;

            if (auth()->check()) {
                // Check 1: Is this user the author?
                if (auth()->id() === $blog->user_id) {
                    $is_locked = false;
                } 
                // Check 2: Has this user already paid for it in the pivot table?
                else {
                    $has_unlocked = DB::table('unlocked_blogs')
                        ->where('user_id', auth()->id())
                        ->where('blog_id', $blog->id)
                        ->exists();

                    if ($has_unlocked) {
                        $is_locked = false;
                    }
                }
            }
        }

        return Inertia::render('frontend/detail', [
            'blog' => $blog,
            'is_locked' => $is_locked,
        ]);
    }

    public function unlock (Blog $blog) {
        $user = auth()->user();

        if($user->credits < 5) {
            return redirect()->back()->with('error', "You don't have enought credits to unlock this post.");
        }

        $user->decrement('credits', 5);

        DB::table('unlocked_blogs')->insert([
            'user_id' => $user->id,
            'blog_id' => $blog->id,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return redirect()->back()->with('success','Article Unlocked Successfully!');
    }

    public function write () {
        return Inertia::render('dashboard/blogs/create');
    }

    public function about () {
        return Inertia::render('frontend/about');
    }

}
