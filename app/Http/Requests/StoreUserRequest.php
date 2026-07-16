<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
        // 'name' => 'required|string|max:255',
        // 'email' => 'required|string|email|max:255|unique:users,email',
        // 'password' => 'required|string|min:8', // 'confirmed' looks for a password_confirmation field
        // 'profile_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048', 
        // 'role_id' => 'sometimes|integer|exists:roles,id',
        // 'is_premium' => 'sometimes|boolean',

        'name' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:users,email',
        'password' => 'required|string|min:8|max:255',
        'profilr_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'

        ];
    }

    public function messages() {
        return [
            // 'profile_image.image' => 'Profile image must be a valid image file.',
            // 'profile_image.mimes' => 'Only jpeg, png, jpg or gif images are allowed.'
        ];
    }
}
