import { NextResponse } from 'next/server';

export async function GET() {
  const content = `# Twina Safaris - Tanzania Wilderness Expeditions
> Premier licensed tour operator based in Arusha, Tanzania. Specializing in wildlife safaris, Kilimanjaro trekking, and Zanzibar beach holidays.

## Core Destinations & Circuit Information
- Serengeti National Park: Great Wildebeest Migration, Central Seronera, Northern Mara River crossings, Big Five game drives.
- Ngorongoro Conservation Area: UNESCO World Heritage site, 600m volcanic crater floor, Black Rhino protection area.
- Tarangire National Park: Large elephant herds, giant baobab trees, Tarangire River wildlife hub.
- Mount Kilimanjaro: Trekking routes including Machame Route (7 days), Lemosho Route (8 days), Marangu Route (6 days).
- Zanzibar Archipelago: Stone Town spice tours, Kendwa and Nungwi beaches, Mnemba Atoll snorkeling.

## Booking & Contact
- Website: https://twinasafaris.com
- Email: info@twinasafaris.com
- Phone: +255 754 000 000
- Location: Arusha Tourism Hub, Arusha, Tanzania
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
