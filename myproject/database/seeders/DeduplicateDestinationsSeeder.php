<?php

namespace Database\Seeders;

use App\Models\Accommodation;
use App\Models\Destination;
use App\Models\Faq;
use App\Models\Safari;
use App\Models\Tour;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class DeduplicateDestinationsSeeder extends Seeder
{
    public function run(): void
    {
        $all = Destination::orderBy('id')->get();
        $grouped = $all->groupBy(fn ($d) => strtolower(trim((string) $d->name)));

        foreach ($grouped as $name => $destinations) {
            if ($destinations->count() <= 1) {
                continue;
            }

            // The master record is the first one (or one with a clean slug)
            $master = $destinations->first(fn ($d) => ! str_contains($d->slug, '-np') && ! str_contains($d->slug, '-1'))
                ?? $destinations->first();

            $duplicateIds = $destinations->pluck('id')->reject(fn ($id) => $id === $master->id)->all();

            if (empty($duplicateIds)) {
                continue;
            }

            // Re-point foreign keys in tours, safaris, faqs, accommodations
            if (Schema::hasTable('tours') && Schema::hasColumn('tours', 'destination_id')) {
                Tour::whereIn('destination_id', $duplicateIds)->update(['destination_id' => $master->id]);
            }

            if (Schema::hasTable('safaris') && Schema::hasColumn('safaris', 'destination_id')) {
                Safari::whereIn('destination_id', $duplicateIds)->update(['destination_id' => $master->id]);
            }

            if (Schema::hasTable('faqs') && Schema::hasColumn('faqs', 'destination_id')) {
                Faq::whereIn('destination_id', $duplicateIds)->update(['destination_id' => $master->id]);
            }

            if (Schema::hasTable('accommodations') && Schema::hasColumn('accommodations', 'destination_id')) {
                Accommodation::whereIn('destination_id', $duplicateIds)->update(['destination_id' => $master->id]);
            }

            // Delete duplicate destination records
            Destination::whereIn('id', $duplicateIds)->delete();
        }
    }
}
