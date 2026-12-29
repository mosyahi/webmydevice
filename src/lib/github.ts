export interface ReleaseInfo {
  version: string;
  downloadUrl: string;
  releasePageUrl: string;
  sizeLabel: string;
  stars: number;
  totalDownloads: number;
  loadingStats: boolean;
}

export const FALLBACK_RELEASE: ReleaseInfo = {
  version: "v3.4.0",
  downloadUrl: "https://github.com/mosyahi/mydevice/releases/latest",
  releasePageUrl: "https://github.com/mosyahi/mydevice/releases",
  sizeLabel: "~4.2 MB",
  stars: 94,
  totalDownloads: 2099,
  loadingStats: false,
};

export async function fetchGitHubReleaseInfo(): Promise<ReleaseInfo> {
  try {
    const headers: HeadersInit = {
      "User-Agent": "mydevice-web",
      Accept: "application/vnd.github+json",
    };

    const [repoRes, releasesRes] = await Promise.all([
      fetch("https://api.github.com/repos/mosyahi/mydevice", {
        headers,
        next: { revalidate: 300 },
      }),
      fetch("https://api.github.com/repos/mosyahi/mydevice/releases?per_page=30", {
        headers,
        next: { revalidate: 300 },
      }),
    ]);

    const repoData = repoRes.ok ? await repoRes.json() : null;
    const releasesData = releasesRes.ok ? await releasesRes.json() : null;

    const stars =
      typeof repoData?.stargazers_count === "number"
        ? repoData.stargazers_count
        : FALLBACK_RELEASE.stars;

    let totalDownloads = FALLBACK_RELEASE.totalDownloads;
    let version = FALLBACK_RELEASE.version;
    let downloadUrl = FALLBACK_RELEASE.downloadUrl;
    let releasePageUrl = FALLBACK_RELEASE.releasePageUrl;
    let sizeLabel = FALLBACK_RELEASE.sizeLabel;

    if (Array.isArray(releasesData) && releasesData.length > 0) {
      totalDownloads = releasesData.reduce(
        (sum: number, rel: { assets?: { download_count?: number }[] }) => {
          const assets = Array.isArray(rel.assets) ? rel.assets : [];
          return (
            sum +
            assets.reduce(
              (aSum: number, asset: { download_count?: number }) =>
                aSum + (typeof asset.download_count === "number" ? asset.download_count : 0),
              0
            )
          );
        },
        0
      );

      const latest =
        releasesData.find(
          (r: { draft?: boolean; prerelease?: boolean }) => !r.draft && !r.prerelease
        ) ?? releasesData[0];
      if (latest?.tag_name) version = latest.tag_name;
      if (latest?.html_url) releasePageUrl = latest.html_url;

      const latestAssets = Array.isArray(latest?.assets) ? latest.assets : [];
      const exeAsset = latestAssets.find(
        (a: { name?: string; browser_download_url?: string; size?: number }) =>
          typeof a.name === "string" && a.name.toLowerCase().endsWith(".exe")
      );

      if (exeAsset?.browser_download_url) {
        downloadUrl = exeAsset.browser_download_url;
      } else if (latest?.html_url) {
        downloadUrl = latest.html_url;
      }

      if (exeAsset?.size) {
        sizeLabel = `${(exeAsset.size / (1024 * 1024)).toFixed(1)} MB`;
      }
    }

    return {
      version,
      downloadUrl,
      releasePageUrl,
      sizeLabel,
      stars,
      totalDownloads,
      loadingStats: false,
    };
  } catch {
    return FALLBACK_RELEASE;
  }
}
