<?php

namespace App\Http\Controllers;

use App\Models\PromptType;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PromptTypesController extends Controller
{
    public function index(): Response
    {
        $promptTypes = PromptType::latest()->paginate(15);

        return Inertia::render('prompt-types/index', [
            'promptTypes' => $promptTypes,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:prompt_types,name',
        ]);

        PromptType::create($validated);

        return redirect()->route('prompt-types.index')
            ->with(['status' => 200, 'msg' => 'Prompt type created.'], 200);
    }

    public function update(Request $request, int $id): RedirectResponse
    {
        $promptType = PromptType::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:prompt_types,name,' . $promptType->id,
        ]);

        $promptType->update($validated);

        return back()->with(['status' => 200, 'msg' => 'Prompt type updated.'], 200);
    }

    public function destroy(int $id): RedirectResponse
    {
        $promptType = PromptType::findOrFail($id);
        $promptType->delete();

        return redirect()->route('prompt-types.index')
            ->with(['status' => 200, 'msg' => 'Prompt type deleted.'], 200);
    }
}
