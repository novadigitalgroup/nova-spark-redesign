/** Veyro product site (subdomain). */
export const VEYRO_SITE_URL = "https://veyro.codevio.be";

/**
 * Direct GitHub Release asset URLs.
 * Prefer ZIP: Safari + multi-hop redirects sometimes leave a truncated .dmg
 * that macOS reports as “disk image is corrupted”. ZIP avoids DiskImageMounter.
 * Expected download size is ~126 MB — wait until Finder shows the full size.
 */
export const VEYRO_DOWNLOAD_URL =
  "https://github.com/novadigitalgroup/nova-spark-redesign/releases/download/veyro-1.1.0/Veyro-1.1.0-arm64-mac.zip";

export const VEYRO_DMG_URL =
  "https://github.com/novadigitalgroup/nova-spark-redesign/releases/download/veyro-1.1.0/Veyro-arm64.dmg";

/** Pretty paths kept as redirects in vercel.json for old links / bookmarks. */
export const VEYRO_DOWNLOAD_PATH = "/downloads/Veyro-1.1.0-arm64-mac.zip";
export const VEYRO_EXPECTED_BYTES = 131_000_000; // ~126 MiB; guide users to verify
