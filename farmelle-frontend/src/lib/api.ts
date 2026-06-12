export async function fetchHomepageData() {
  const apiUrl = process.env.NEXT_PUBLIC_WP_API_URL;
  if (!apiUrl) {
    throw new Error('NEXT_PUBLIC_WP_API_URL is not defined in .env.local');
  }

  try {
    const response = await fetch(`${apiUrl}/homepage`, {
      next: { revalidate: 60 } // Revalidate every 60 seconds
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch homepage data: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching homepage data:', error);
    // Return empty fallback data if API is unreachable
    return {
      hero_slides: [],
      best_sellers: [],
      promotional_banners: [],
      new_arrivals: [],
      limited_edition: []
    };
  }
}

export async function fetchCategories() {
  const apiUrl = process.env.NEXT_PUBLIC_WP_API_URL;
  if (!apiUrl) return [];

  try {
    const response = await fetch(`${apiUrl}/categories`, {
      next: { revalidate: 3600 } // Cache for an hour
    });
    if (!response.ok) return [];
    return await response.json();
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}
