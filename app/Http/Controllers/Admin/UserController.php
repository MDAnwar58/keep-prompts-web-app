<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ImagePrompt;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(): Response
    {
        $users = User::withCount('imagePrompts')->latest()->paginate(15);

        return Inertia::render('admin/users', [
            'users' => $users,
        ]);
    }

    public function edit(User $user): Response
    {
        return Inertia::render('admin/users/edit', [
            'user' => $user,
        ]);
    }

    public function update(Request $request, int $id): RedirectResponse
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email,' . $user->id,
            'role' => 'required|string|in:user,admin',
        ]);

        $user->update($validated);

        return redirect()->route('admin.users.index')
            ->with([
                'status' => 200,
                'msg' => 'User has been Updated!'
            ], 200);
    }

    public function destroy(int $id): RedirectResponse
    {
        $user = User::findOrFail($id);

        if (!$user)
            return back()->with([
                'status' => 404,
                'msg' => 'User not found!'
            ], 200);

        if ($user->avatar) {
            $relative = str_replace(Storage::url(''), '', $user->avatar);
            if (Storage::disk('public')->exists($relative)) {
                Storage::disk('public')->delete($relative);
            }
        }

        foreach ($user->imagePrompts as $prompt) {
            if ($prompt->image_path) {
                $relative = str_replace(Storage::url(''), '', $prompt->image_path);
                if (Storage::disk('public')->exists($relative)) {
                    Storage::disk('public')->delete($relative);
                }
            }
        }

        $user->imagePrompts()->delete();
        $user->delete();

        return redirect()->route('admin.users.index')
            ->with([
                'status' => 200,
                'msg' => 'User has been deleted!'
            ], 200);
    }

    public function prompts(int $id): Response
    {
        $user = User::findOrFail($id);

        $prompts = ImagePrompt::where('user_id', $user->id)
            ->latest()
            ->paginate(12);

        return Inertia::render('admin/users/prompts', [
            'user' => $user,
            'prompts' => $prompts,
        ]);
    }
}
