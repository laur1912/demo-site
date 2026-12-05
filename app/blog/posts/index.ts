import type { Post } from "./types";
import { aiCompanions } from "./ai-companions-mental-health";
import { postpartumGap } from "./postpartum-mental-health-care-gap";
import { exerciseMemory } from "./exercise-brain-waves-memory";

// To add a post: copy one of the post files, change the content, import it here
// and add it to this list. Newest first.
export const posts: Post[] = [exerciseMemory, postpartumGap, aiCompanions];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
