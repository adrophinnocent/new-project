<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Destination;
use App\Models\Tour;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SubmitTourPackageV2CreateButtonTest extends TestCase
{
    use RefreshDatabase;

    public function test_v2_create_page_shows_single_submit_tour_button(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $response = $this->actingAs($admin)->get(route('admin.tour-packages-v2.create'));
        $response->assertOk();
        $response->assertSee('Submit Tour');
        $response->assertDontSee('>Save Draft<', false);
        $response->assertDontSee('>Publish<', false);
    }

    public function test_v2_edit_page_preserves_save_draft_and_publish_buttons(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $category = Category::create(['name' => 'Safari', 'slug' => 'safari']);
        $destination = Destination::create(['name' => 'Serengeti', 'slug' => 'serengeti']);

        $tour = Tour::create([
            'title' => 'Existing V2 Tour',
            'slug' => 'existing-v2-tour',
            'category_id' => $category->id,
            'destination_id' => $destination->id,
            'price' => 1200,
            'duration_days' => 3,
            'is_published' => false,
        ]);

        $response = $this->actingAs($admin)->get(route('admin.tour-packages-v2.edit', $tour));
        $response->assertOk();
        $response->assertSee('Save Draft');
        $response->assertSee('Publish');
        $response->assertSee('Preview');
    }

    public function test_v2_submitting_create_tour_saves_as_draft_and_redirects_to_v2_index(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $category = Category::create(['name' => 'Safari', 'slug' => 'safari']);
        $destination = Destination::create(['name' => 'Serengeti', 'slug' => 'serengeti']);

        $payload = [
            'title' => 'New V2 Single Action Tour',
            'slug' => 'new-v2-single-action-tour',
            'category_id' => $category->id,
            'destination_id' => $destination->id,
            'price' => 1800,
            'duration_days' => 5,
            'duration_nights' => 4,
            'save_action' => 'draft',
        ];

        $response = $this->actingAs($admin)->post(route('admin.tour-packages-v2.store'), $payload);

        $response->assertRedirect(route('admin.tour-packages-v2.index'));
        $response->assertSessionHas('success');

        $tour = Tour::where('slug', 'new-v2-single-action-tour')->first();
        $this->assertNotNull($tour);
        $this->assertFalse((bool) $tour->is_published);
    }
}
