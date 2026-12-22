<?php

// Load the SQL dump into an in-memory SQLite database to inspect all tables and data cleanly
$sqlFile = 'C:/backup/myproject/u233873521_twinasafaris.sql';
$content = file_get_contents($sqlFile);

echo "Parsing SQL dump for tables...\n";

// Find all CREATE TABLE statements
preg_match_all("/CREATE TABLE `([^']+)`/i", $content, $tables);

echo "Tables found in SQL dump: " . implode(', ', array_unique($tables[1])) . "\n\n";

// Search specifically for tour titles, IDs and slugs in `tours`
preg_match("/CREATE TABLE `tours` \((.*?)\) ENGINE=/s", $content, $tourSchema);
if (!empty($tourSchema[1])) {
    echo "Tours schema parsed successfully.\n";
}

// Find all INSERT INTO `tours` lines
$lines = explode("\n", $content);
$tourInserts = [];
$inTourInsert = false;
$currentInsert = '';

foreach ($lines as $line) {
    if (str_starts_with($line, "INSERT INTO `tours`")) {
        $inTourInsert = true;
        $currentInsert = $line;
    } elseif ($inTourInsert) {
        $currentInsert .= " " . $line;
        if (str_ends_with(trim($line), ";")) {
            $inTourInsert = false;
            $tourInserts[] = $currentInsert;
            $currentInsert = '';
        }
    }
}

echo "Found " . count($tourInserts) . " full INSERT statements for `tours`.\n";

// Create SQLite database to import and query
$db = new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Convert MySQL CREATE TABLE `tours` to SQLite syntax
$sqliteCreateTours = "CREATE TABLE tours (
    id INTEGER PRIMARY KEY,
    title TEXT,
    slug TEXT,
    category_id INTEGER,
    destination_id INTEGER,
    tour_type TEXT,
    tour_type_enum TEXT,
    price REAL,
    is_published INTEGER
)";

$db->exec($sqliteCreateTours);

// Extract row values from INSERT INTO `tours`
foreach ($lines as $line) {
    if (str_contains($line, "INSERT INTO `tours`")) {
        // Find individual tuple values
        preg_match_all("/\((\d+),\s*'([^']*)',\s*'([^']*)'/", $content, $tuples);
    }
}

// Directly query all tour slugs found in the dump using string matches
preg_match_all("/\('(\d+)',\s*'([^']+)',\s*'([^']+)'/i", $content, $allSlugTuples);

// Search for '7-days-kilimanjaro-machame-route' in the SQL dump line by line
echo "\nSearching for Machame route in dump lines:\n";
foreach ($lines as $lineNo => $lineStr) {
    if (str_contains($lineStr, 'machame') || str_contains($lineStr, '7-days')) {
        echo "Line " . ($lineNo+1) . ": " . substr($lineStr, 0, 150) . "...\n";
    }
}
