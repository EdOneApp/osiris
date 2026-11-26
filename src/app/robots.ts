export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://osiris.myoctogone.com/sitemap.xml",
  };
}
