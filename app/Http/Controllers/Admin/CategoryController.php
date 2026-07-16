<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Http\Requests\StoreCategoryRequest;
use App\Models\Category;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // $categories = Category::latest()->paginate(3);
        $categories = Category::latest()->paginate(5);

        return Inertia::render('dashboard/categories/index', [
            'categories' => $categories,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // dd('hi');
        return Inertia::render('dashboard/categories/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCategoryRequest $request)
    {
        // dd($request);
        $category = Category::create([
            'name' => $request->name,
            'slug' => $request->slug,
        ]);

        return redirect()->route('categories.index')->with('success', '✅ Category created successfully.')->with('flash_id', uniqid());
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
        $category = Category::findOrFail($id);
        // dd($category);
        return Inertia::render('dashboard/categories/edit', [
            'category' => $category,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // dd($request);
        $category = Category::findOrFail($id);
        $category->update($request->all());
        // $category-> save(); we only need save() when manually assigning values;

        return redirect()->route('categories.index')->with('success', '✅ Category updated successfully')->with('flash_id', uniqid());
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        // dd($id);

        $category = Category::findOrFail($id);
        // dd($category);  
        $category->delete();

        return redirect()
            ->route('categories.index')
            ->with('success', 'You have deleted successfully!');
    }
}
