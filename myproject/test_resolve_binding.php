<?php

require __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Tour;

echo "Testing resolveRouteBinding in Laravel environment...\n";

$tourModel = new Tour();

$testSlug1 = '7-days-kilimanjaro-machame-route';
$resolved1 = $tourModel->resolveRouteBinding($testSlug1);
echo "Resolving '$testSlug1': " . ($resolved1 ? "FOUND (ID: {$resolved1->id}, Title: '{$resolved1->title}', Slug: '{$resolved1->slug}')" : "NOT FOUND") . "\n";

$testSlug2 = '7-days-machame-route-kilimanjaro-climb';
$resolved2 = $tourModel->resolveRouteBinding($testSlug2);
echo "Resolving '$testSlug2': " . ($resolved2 ? "FOUND (ID: {$resolved2->id}, Title: '{$resolved2->title}', Slug: '{$resolved2->slug}')" : "NOT FOUND") . "\n";

$testId = '13';
$resolvedId = $tourModel->resolveRouteBinding($testId);
echo "Resolving ID '$testId': " . ($resolvedId ? "FOUND (ID: {$resolvedId->id}, Title: '{$resolvedId->title}', Slug: '{$resolvedId->slug}')" : "NOT FOUND") . "\n";
