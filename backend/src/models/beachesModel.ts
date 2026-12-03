import { BeachDTO } from "../DTOs/beachDTO";
const PACKAGE_ID = "92b0de8f-1ada-44a7-84cf-adc04868e990";
const BASE_URL = "https://ckan0.cf.opendata.inter.prod-toronto.ca/api/3/action";

interface CkanResource {
  id: string;
  datastore_active: boolean;
  name?: string;
}

interface CkanPackageResponse {
  success: boolean;
  result: {
    resources: CkanResource[];
  };
}

interface CkanDatastoreResponse {
  success: boolean;
  result: {
    records: BeachDTO[];
  };
}

// 2. Helper functions using modern async/await + fetch
async function fetchPackageResources(
  packageId: string,
): Promise<CkanResource[]> {
  const response = await fetch(`${BASE_URL}/package_show?id=${packageId}`);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch package metadata: ${response.status} ${response.statusText}`,
    );
  }

  const data = (await response.json()) as CkanPackageResponse;
  return data.result.resources;
}

async function fetchDatastoreRecords(resourceId: string): Promise<BeachDTO[]> {
  const response = await fetch(`${BASE_URL}/datastore_search?id=${resourceId}`);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch datastore records: ${response.status} ${response.statusText}`,
    );
  }

  const data = (await response.json()) as CkanDatastoreResponse;
  return data.result.records;
}

// 3. Cache the promise to avoid race conditions and redundant API calls
let cachedBeachesPromise: Promise<BeachDTO[]> | null = null;

async function loadBeachesData(): Promise<BeachDTO[]> {
  const resources = await fetchPackageResources(PACKAGE_ID);
  const datastoreResources = resources.filter((r) => r.datastore_active);

  if (datastoreResources.length === 0) {
    throw new Error(
      "No active datastore resources found for Toronto beaches package.",
    );
  }

  return fetchDatastoreRecords(datastoreResources[0].id);
}

// 4. Exported model function
export async function getBeachesResource(): Promise<BeachDTO[]> {
  if (!cachedBeachesPromise) {
    cachedBeachesPromise = loadBeachesData().catch((error) => {
      // Reset cache on failure so future requests can retry
      cachedBeachesPromise = null;
      throw error;
    });
  }

  return cachedBeachesPromise;
}
interface WikimediaPhoto {
  title: string;
  thumbnailUrl: string;
  fullImageUrl: string;
  license: string;
}

interface BeachMediaConfig {
  category?: string;
  fallbackSearch: string;
}

// Normalized lookup map covering all Toronto beaches from City of Toronto Open Data
const TORONTO_BEACH_MEDIA_MAP: Record<string, BeachMediaConfig> = {
  bluffersparkbeach: {
    category: "Category:Bluffer's_Park",
    fallbackSearch: "Bluffer's Park Beach Toronto",
  },
  bluffersbeach: {
    category: "Category:Bluffer's_Park",
    fallbackSearch: "Bluffer's Park Beach Toronto",
  },
  centreislandbeach: {
    category: "Category:Centre_Island_(Toronto)",
    fallbackSearch: "Centre Island Beach Toronto",
  },
  cherrybeach: {
    category: "Category:Cherry_Beach",
    fallbackSearch: "Cherry Beach Toronto",
  },
  cherryclarkebeach: {
    category: "Category:Cherry_Beach",
    fallbackSearch: "Cherry Beach Toronto",
  },
  gibraltarpointbeach: {
    category: "Category:Gibraltar_Point",
    fallbackSearch: "Gibraltar Point Beach Toronto",
  },
  torontogibraltarpointbeach: {
    category: "Category:Gibraltar_Point",
    fallbackSearch: "Gibraltar Point Beach Toronto",
  },
  hanlanspointbeach: {
    category: "Category:Hanlan's_Point",
    fallbackSearch: "Hanlan's Point Beach Toronto",
  },
  kewbalmybeach: {
    category: "Category:Kew_Beach",
    fallbackSearch: "Kew Balmy Beach Toronto",
  },
  mariecurtisparkeastbeach: {
    category: "Category:Marie_Curtis_Park",
    fallbackSearch: "Marie Curtis Park Beach Toronto",
  },
  rougebeach: {
    category: "Category:Rouge_Beach",
    fallbackSearch: "Rouge Beach Toronto",
  },
  sunnysidebeach: {
    category: "Category:Sunnyside_Beach",
    fallbackSearch: "Sunnyside Beach Toronto",
  },
  wardsislandbeach: {
    category: "Category:Ward's_Island",
    fallbackSearch: "Ward's Island Beach Toronto",
  },
  woodbinebeach: {
    category: "Category:Woodbine_Beach",
    fallbackSearch: "Woodbine Beach Toronto",
  },
  woodbinebeaches: {
    category: "Category:Woodbine_Beach",
    fallbackSearch: "Woodbine Beach Toronto",
  },
};

// Simple in-memory cache so repeated requests for the same beach are instant
const photoCache = new Map<string, WikimediaPhoto[]>();

function normalizeBeachKey(input: string): string {
  return input
    .replace(/^Category:/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, ""); // Strips spaces, underscores, hyphens, and apostrophes
}

async function queryWikimediaCommons(
  queryParams: Record<string, string>,
): Promise<WikimediaPhoto[]> {
  const params = new URLSearchParams({
    action: "query",
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: "800",
    format: "json",
    ...queryParams,
  });

  const url = "https://commons.wikimedia.org/w/api.php?" + params.toString();

  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "CanISwimTO/1.0 (https://localhost:3000; lonelyaraya@gmail.com)",
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Wikimedia API error: ${response.status} ${response.statusText}`,
    );
  }

  const data = await response.json();
  if (!data.query || !data.query.pages) return [];

  const pages = data.query.pages as Record<
    string,
    {
      title: string;
      imageinfo?: Array<{
        thumburl: string;
        url: string;
        extmetadata?: { LicenseShortName?: { value: string } };
      }>;
    }
  >;

  return Object.values(pages)
    .filter((file) => {
      // Filter out SVGs/maps/icons so only actual photos (JPG/PNG/WebP) are returned
      const lowerTitle = file.title.toLowerCase();
      const isPhoto =
        lowerTitle.endsWith(".jpg") ||
        lowerTitle.endsWith(".jpeg") ||
        lowerTitle.endsWith(".png") ||
        lowerTitle.endsWith(".webp");
      return isPhoto && file.imageinfo && file.imageinfo.length > 0;
    })
    .map((file) => {
      const info = file.imageinfo![0];
      return {
        title: file.title.replace("File:", ""),
        thumbnailUrl: info.thumburl,
        fullImageUrl: info.url,
        license:
          info.extmetadata?.LicenseShortName?.value || "See Wikimedia page",
      };
    });
}

export async function getBeachPhotosByCategory(
  beachInput = "Category:Beaches_of_Toronto",
): Promise<WikimediaPhoto[]> {
  const key = normalizeBeachKey(beachInput);

  if (photoCache.has(key)) {
    return photoCache.get(key)!;
  }

  const mapped = TORONTO_BEACH_MEDIA_MAP[key];
  const targetCategory =
    mapped?.category ??
    (beachInput.startsWith("Category:")
      ? beachInput
      : `Category:${beachInput}`);

  // 1. Try exact Wikimedia Commons Category first
  let photos = await queryWikimediaCommons({
    generator: "categorymembers",
    gcmtitle: targetCategory,
    gcmtype: "file",
    gcmlimit: "1",
  });

  // 2. Fallback to keyword file search if the category has no direct image files
  if (photos.length === 0) {
    const searchQuery =
      mapped?.fallbackSearch ??
      beachInput
        .replace(/^Category:/i, "")
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ")
        .trim();

    photos = await queryWikimediaCommons({
      generator: "search",
      gsrsearch: `filetype:bitmap ${searchQuery}`,
      gsrnamespace: "6", // File namespace
      gsrlimit: "15",
    });
  }

  // 3. Final fallback to general Toronto Beaches category if still empty
  if (photos.length === 0) {
    photos = await queryWikimediaCommons({
      generator: "categorymembers",
      gcmtitle: "Category:The_Beaches,_Toronto",
      gcmtype: "file",
      gcmlimit: "10",
    });
  }

  photoCache.set(key, photos);
  return photos;
}
