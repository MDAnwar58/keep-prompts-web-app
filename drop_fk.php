<?php
require __DIR__ . '/vendor/autoload.php';
$app = require __DIR__ . '/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

DB::statement('SET FOREIGN_KEY_CHECKS=0');
DB::statement('ALTER TABLE image_prompt_collections DROP FOREIGN KEY `1`');
DB::statement('ALTER TABLE image_prompt_collections DROP INDEX `1`');
DB::statement('ALTER TABLE image_prompt_collections DROP COLUMN prompt_type_id');
DB::statement('SET FOREIGN_KEY_CHECKS=1');
echo 'Done' . PHP_EOL;
