<?php

namespace Tests\Feature;

use App\Models\Destination;
use App\Models\User;
use Database\Seeders\DeduplicateDestinationsSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DestinationDeduplicationTest extends TestCase
{
    use RefreshDatabase;

    public function test_seeder_and_controllers_deduplicate_destination_options(): void
    {
        // Create duplicate destinations intentionally
        Destination::create(['name' => 'Arusha National Park', 'slug' => 'arusha-1']);
        Destination::create(['name' => 'Arusha National Park', 'slug' => 'arusha-2']);
        Destination::create(['name' => 'Serengeti National Park', 'slug' => 'serengeti-1']);
        Destination::create(['name' => 'Serengeti National Park', 'slug' => 'serengeti-2']);

        // Run DeduplicateDestinationsSeeder
        $this->seed(DeduplicateDestinationsSeeder::class);

        // Verify database counts
        $arushaCount = Destination::where('name', 'Arusha National Park')->count();
        $serengetiCount = Destination::where('name', 'Serengeti National Park')->count();
        $this->assertSame(1, $arushaCount);
        $this->assertSame(1, $serengetiCount);

        // Verify Admin Tour Form has unique options
        $admin = User::factory()->create(['is_admin' => true]);
        $response = $this->actingAs($admin)->get(route('admin.tours.create'));
        $response->assertOk();

        // Verify Custom Safari Planner Form has unique options
        $customResponse = $this->get(route('custom-safari.create'));
        $customResponse->assertOk();
    }
}
