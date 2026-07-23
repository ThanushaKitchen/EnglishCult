import type { MetadataRoute } from "next";
export default function sitemap():MetadataRoute.Sitemap{const base="https://[YOUR_DOMAIN]";return ["","/about","/services","/programs","/college-training","/success-stories","/resources","/contact","/legal"].map(path=>({url:`${base}${path}`,lastModified:new Date(),changeFrequency:path===""?"weekly":"monthly",priority:path===""?1:.8}))}
