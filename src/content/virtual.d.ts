declare module "virtual:wepix-content" {
  import type { PostMeta, SiteNumber } from "./types";
  export const posts: PostMeta[];
  export const numbers: Record<string, SiteNumber>;
}
