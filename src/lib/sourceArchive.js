import { base44 } from "@/api/base44Client";

// Private snapshot of this app's source, stored in the app's own private storage.
export const SOURCE_ARCHIVE_URI =
  "mp/private/6a849bcd3e04d068553b4af7/app-users/6a849bcd3e04d068553b4af8/e0239a439_iabt-jericho-source.zip";

export async function downloadSourceArchive() {
  const { signed_url } = await base44.integrations.Core.CreateFileSignedUrl({
    file_uri: SOURCE_ARCHIVE_URI,
    expires_in: 3600,
  });
  const link = document.createElement("a");
  link.href = signed_url;
  link.download = "iabt-jericho-source.zip";
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}