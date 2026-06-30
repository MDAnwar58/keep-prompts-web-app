<?php

namespace App\Http\Controllers;

use App\Models\ImagePrompt;
use App\Models\PromptType;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PromptsController extends Controller
{
    public function index(Request $request): Response
    {
        $search = $request->query('search');
        $promptTypeId = $request->query('prompt_type_id');

        $prompts = ImagePrompt::with(['user', 'promptType'])
            ->where('user_id', $request->user()->id)
            ->when($search, fn($query, $search) => $query->where('title', 'like', "%{$search}%"))
            ->when($promptTypeId, fn($query, $promptTypeId) => $query->where('prompt_type_id', $promptTypeId))
            ->latest()
            ->paginate(8);

        $promptTypes = PromptType::orderBy('name')->get();

        return Inertia::render('prompts/index', [
            'prompts' => $prompts,
            'search' => $search,
            'promptTypes' => $promptTypes,
        ]);
    }

    public function create(): Response
    {
        $promptTypes = PromptType::orderBy('name')->get();

        return Inertia::render('prompts/create', [
            'promptTypes' => $promptTypes,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:46080',
            'desc' => 'required|string',
            'prompt_type_id' => 'nullable|integer|exists:prompt_types,id',
        ]);

        $data = [
            'title' => $validated['title'],
            'desc' => $validated['desc'],
            'prompt_type_id' => $validated['prompt_type_id'] ?? null,
        ];

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('prompts', 'public');
            $data['image_path'] = Storage::url($path);
        }

        $request->user()->imagePrompts()->create($data);

        return redirect()->route('prompts.index')
            ->with([
                'status' => 200,
                'msg' => 'The prompt has been added!'
            ], 200);
    }

    public function destroy(Request $request, int $id): RedirectResponse
    {
        $prompt = ImagePrompt::findOrFail($id);

        if (intval($prompt->user_id) !== $request->user()->id) {
            return back()->with([
                'status' => 500,
                'msg' => 'You are unauthorized!'
            ], 200);
        }

        if ($prompt->image_path) {
            $relative = str_replace(Storage::url(''), '', $prompt->image_path);
            if (Storage::disk('public')->exists($relative)) {
                Storage::disk('public')->delete($relative);
            }
        }

        $prompt->delete();

        return redirect()->route('prompts.index')
            ->with([
                'status' => 200,
                'msg' => 'The prompt has been deleted!'
            ], 200);
    }

    public function update(Request $request, int $id): RedirectResponse
    {
        $prompt = ImagePrompt::findOrFail($id);

        if (intval($prompt->user_id) !== $request->user()->id) {
            return back()->with([
                'status' => 500,
                'msg' => 'You are unauthorized!'
            ], 200);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'desc' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:46080',
            'prompt_type_id' => 'nullable|integer|exists:prompt_types,id',
        ]);

        $data = [
            'title' => $validated['title'],
            'desc' => $validated['desc'],
            'prompt_type_id' => $validated['prompt_type_id'] ?? null,
        ];

        if ($request->hasFile('image')) {
            if ($prompt->image_path) {
                $relative = str_replace(Storage::url(''), '', $prompt->image_path);
                if (Storage::disk('public')->exists($relative)) {
                    Storage::disk('public')->delete($relative);
                }
            }

            $path = $request->file('image')->store('prompts', 'public');
            $data['image_path'] = Storage::url($path);
        }

        $prompt->update($data);

        return back()->with([
            'status' => 200,
            'msg' => 'The prompt has been Updated!'
        ], 200);
    }

    public function addExtraPrompt(Request $request, int $id): RedirectResponse
    {
        $prompt = ImagePrompt::findOrFail($id);

        $validated = $request->validate([
            'extra_desc' => 'required|string',
        ]);

        $prompt->update([
            'extra_desc' => $validated['extra_desc'],
        ]);

        return back()->with('toast', ['type' => 'success', 'message' => 'Extra prompt updated successfully.']);
    }
}
