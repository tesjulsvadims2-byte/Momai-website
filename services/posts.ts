import type { BlogPost } from '../types';
// NOTE: These packages are loaded via the importmap in index.html
import fm from 'front-matter';
import { marked } from 'marked';
import { postSlugs } from '../src/posts/index.ts';

// In-memory cache to store fetched posts and improve performance
let allPostsCache: BlogPost[] | null = null;

/**
 * Parses raw markdown content into a BlogPost object.
 * @param slug - The slug of the post.
 * @param rawContent - The raw string content of the .md file.
 * @returns A promise resolving to a BlogPost object.
 */
const parsePost = async (slug: string, rawContent: string): Promise<BlogPost> => {
    const { attributes, body } = fm<any>(rawContent);
    const htmlContent = await marked.parse(body);

    // Format date for a consistent, readable display
    const date = new Date(attributes.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
    
    return {
        id: slug,
        slug: slug,
        title: attributes.title,
        excerpt: attributes.excerpt,
        content: htmlContent,
        date: date,
        imageUrl: attributes.imageUrl || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800',
        categories: attributes.categories || [],
    };
};

/**
 * Fetches and parses all blog posts from the markdown files.
 * Uses an in-memory cache to avoid re-fetching on subsequent calls.
 * @returns A promise that resolves to an array of all blog posts.
 */
export const getPosts = async (): Promise<BlogPost[]> => {
    if (allPostsCache) {
        return Promise.resolve(allPostsCache);
    }

    try {
        const postsPromises = postSlugs.map(async (slug) => {
            const res = await fetch(`/src/posts/${slug}.md`);
            if (!res.ok) throw new Error(`Failed to fetch post: ${slug}`);
            const rawContent = await res.text();
            return parsePost(slug, rawContent);
        });

        const postsData = await Promise.all(postsPromises);
        
        // Sort posts by date, newest first
        const sortedPosts = postsData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        
        allPostsCache = sortedPosts; // Cache the result
        return sortedPosts;
    } catch (error) {
        console.error("Error fetching or parsing markdown files:", error);
        return []; // Return an empty array on failure
    }
};

/**
 * Fetches and parses a single post by its slug. Checks cache first.
 * @param slug - The slug of the post to fetch.
 * @returns A promise that resolves to the BlogPost object or null if not found.
 */
export const getPostBySlug = async (slug: string): Promise<BlogPost | null> => {
    // Check cache first for immediate access
    if (allPostsCache) {
        const cachedPost = allPostsCache.find(p => p.slug === slug);
        if (cachedPost) return cachedPost;
    }

    // If not in cache, fetch it directly. This is useful for direct page loads.
    try {
        const res = await fetch(`/src/posts/${slug}.md`);
        if (!res.ok) {
            console.error(`Post with slug "${slug}" not found.`);
            return null;
        }
        const rawContent = await res.text();
        return parsePost(slug, rawContent);
    } catch (error) {
        console.error(`Error fetching post ${slug}:`, error);
        return null;
    }
};

/**
 * Filters posts by a given category slug.
 * @param categorySlug - The slug of the category (e.g., 'ai-tools').
 * @returns A promise that resolves to an array of blog posts in that category.
 */
export const getPostsByCategory = async (categorySlug: string): Promise<BlogPost[]> => {
    const allPosts = await getPosts(); // Ensures cache is populated
    const formattedCategory = categorySlug.replace(/-/g, ' ');
    const posts = allPosts.filter(post => 
        post.categories.some(cat => cat.toLowerCase() === formattedCategory)
    );
    return Promise.resolve(posts);
};