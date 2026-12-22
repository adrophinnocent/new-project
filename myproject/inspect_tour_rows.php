<?php

$sqlFile = 'C:/backup/myproject/u233873521_twinasafaris.sql';
$content = file_get_contents($sqlFile);

// Extract all insert statements for tours
preg_match_all("/INSERT INTO `tours` \((.*?)\) VALUES\s*(.*?);/s", $content, $matches, PREG_SET_ORDER);

echo "Checking tour rows in SQL dump...\n";

foreach ($matches as $idx => $match) {
    $columns = array_map(fn($c) => trim($c, " `\t\n\r"), explode(',', $match[1]));
    $valuesBlock = $match[2];

    // Parse individual rows
    preg_match_all("/\((.*?)\)(?:,|\$)/s", $valuesBlock, $rowMatches);

    foreach ($rowMatches[1] as $rIdx => $rowStr) {
        // Find title and slug in rowStr
        if (preg_match("/\d+,\s*'([^']+)',\s*'([^']+)'/", $rowStr, $titleSlug)) {
            $title = $titleSlug[1];
            $slug = $titleSlug[2];
            echo "Row #".($rIdx+1).": Title='$title', Slug='$slug'\n";
        }
    }
}
