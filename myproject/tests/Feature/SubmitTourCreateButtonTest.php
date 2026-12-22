<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Destination;
use App\Models\Tour;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SubmitTourCreateButtonTest extends TestCase
{
    use RefreshDatabase;

    public function test_create_tour_page_offers_draft_and_publish_actions(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $response = $this->actingAs($admin)->get(route('admin.tours.create'));
        $response->assertOk();
        $response->assertSee('Save Draft');
        $response->assertSee('Publish Tour');
        $response->assertDontSee('Submit Tour');
        $response->assertSee('publishValidationMessage');
    }

    public function test_edit_tour_page_preserves_save_draft_and_publish_buttons(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $category = Category::create(['name' => 'Safari', 'slug' => 'safari']);
        $destination = Destination::create(['name' => 'Serengeti', 'slug' => 'serengeti']);

        $tour = Tour::create([
            'title' => 'Existing Tour',
            'slug' => 'existing-tour',
            'category_id' => $category->id,
            'destination_id' => $destination->id,
            'tour_type_enum' => 'kilimanjaro',
            'price' => 1200,
            'duration_days' => 3,
            'is_published' => false,
        ]);

        $response = $this->actingAs($admin)->get(route('admin.tours.edit', $tour));
        $response->assertOk();
        $response->assertSee('Save Draft');
        $response->assertSee('Publish Tour');
        $response->assertDontSee('Submit Tour');
        $response->assertSee('value="kilimanjaro" selected', false);
    }

    public function test_create_tour_can_be_saved_as_an_incomplete_draft(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);

        $response = $this->actingAs($admin)->post(route('admin.tours.store'), [
            'title' => 'Incomplete Draft Tour',
            'save_action' => 'draft',
        ]);

        $response->assertRedirect(route('admin.tours.index'));
        $response->assertSessionHas('success');

        $tour = Tour::where('title', 'Incomplete Draft Tour')->firstOrFail();
        $this->assertFalse((bool) $tour->is_published);
        $this->assertNull($tour->price);
        $this->assertNull($tour->duration_days);
    }

    public function test_create_tour_can_be_published_after_required_fields_are_provided(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $category = Category::create(['name' => 'Kilimanjaro Trekking', 'slug' => 'kilimanjaro-trekking']);
        $destination = Destination::create(['name' => 'Mount Kilimanjaro', 'slug' => 'mount-kilimanjaro']);

        $response = $this->actingAs($admin)->post(route('admin.tours.store'), [
            'title' => 'Publishable Kilimanjaro Tour',
            'category_id' => $category->id,
            'destination_id' => $destination->id,
            'tour_type_enum' => 'kilimanjaro',
            'short_description' => 'A complete Kilimanjaro tour for testing.',
            'price' => 1500,
            'duration_days' => 7,
            'difficulty' => 'challenging',
            'save_action' => 'publish',
        ]);

        $response->assertRedirect(route('admin.tours.index'));
        $response->assertSessionHas('success');

        $tour = Tour::where('title', 'Publishable Kilimanjaro Tour')->firstOrFail();
        $this->assertTrue((bool) $tour->is_published);
    }

    public function test_submitting_create_tour_saves_as_draft_and_redirects_to_tour_management(): void
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $category = Category::create(['name' => 'Safari', 'slug' => 'safari']);
        $destination = Destination::create(['name' => 'Serengeti', 'slug' => 'serengeti']);

        $payload = [
            'title' => 'New Single Action Tour',
            'slug' => 'new-single-action-tour',
            'category_id' => $category->id,
            'destination_id' => $destination->id,
            'price' => 1500,
            'duration_days' => 4,
            'duration_nights' => 3,
            'save_action' => 'draft',
        ];

        $response = $this->actingAs($admin)->post(route('admin.tours.store'), $payload);

        $response->assertRedirect(route('admin.tours.index'));
        $response->assertSessionHas('success');

        $tour = Tour::where('slug', 'new-single-action-tour')->first();
        $this->assertNotNull($tour);
        $this->assertFalse((bool) $tour->is_published);
    }
}
