<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ImagePrompt extends Model
{
    protected $table = 'image_prompt_collections';

    protected $fillable = [
        'user_id',
        'title',
        'image_path',
        'desc',
        'extra_desc',
        'prompt_type_id',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function promptType(): BelongsTo
    {
        return $this->belongsTo(PromptType::class);
    }
}
