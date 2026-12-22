<?php

$sqlFile = 'C:/backup/myproject/u233873521_twinasafaris.sql';
if (!file_exists($sqlFile)) {
    echo "File not found: {$sqlFile}\n";
    exit(1);
}

$content = file_get_contents($sqlFile);

echo "Analyzing SQL dump file: " . strlen($content) . " bytes\n";

// 1. Check for tours table inserts
preg_match_all("/INSERT INTO `tours` \((.*?)\) VALUES\s*(.*?);/s", $content, $tourMatches);

if (!empty($tourMatches[0])) {
    echo "Found " . count($tourMatches[0]) . " INSERT blocks for `tours`.\n";
} else {
    echo "No INSERT INTO `tours` found using pattern, checking table structure and rows...\n";
}

// 2. Check for destinations table inserts
preg_match_all("/INSERT INTO `destinations` \((.*?)\) VALUES\s*(.*?);/s", $content, $destMatches);
if (!empty($destMatches[2])) {
    echo "Found destinations INSERT data:\n";
    foreach ($destMatches[2] as $valBlock) {
        preg_match_all("/\(\d+,\s*'([^']+)'/", $valBlock, $dNames);
        if (!empty($dNames[1])) {
            echo "Destinations count in block: " . count($dNames[1]) . "\n";
            print_r(array_count_values($dNames[1]));
        }
    }
}

// 3. Search for specific tour slugs in the SQL file
$targetSlugs = [
    '7-days-kilimanjaro-machame-route',
    'machame-route-kilimanjaro-trek',
    'tarangire-serengeti-ngorongoro-4-days',
    'manyara-serengeti-ngorongoro-4-days',
];

foreach ($targetSlugs as $slug) {
    if (str_contains($content, "'$slug'") || str_contains($content, "\"$slug\"")) {
        echo "FOUND slug '$slug' in SQL dump.\n";
    } else {
        echo "MISSING slug '$slug' in SQL dump!\n";
    }
}
