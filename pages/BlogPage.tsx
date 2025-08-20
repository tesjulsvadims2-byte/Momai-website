
import React, { useState, useEffect } from 'react';
import type { BlogPost } from '../types';
import { getPosts } from '../services/posts';
import BlogPostCard from '../components/BlogPostCard';

const BlogPage: React.FC = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            try {
                const allPosts = await getPosts();
                setPosts(allPosts);
            } catch (err) {
                setError('Failed to load blog posts. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return (
        <div className="bg-latte py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-peach-700 mb-4">
                        <span className="hand-drawn">The MomAI Blog</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Your go-to resource for mom-friendly AI tips, side hustle ideas, and productivity hacks.
                    </p>
                </div>
                
                {loading && <p className="text-center mt-8">Loading posts...</p>}
                {error && <p className="text-center text-red-500 my-8">{error}</p>}

                {!loading && !error && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map(post => (
                            <BlogPostCard key={post.id} post={post} />
                        ))}
                    </div>
                )}

                {!loading && posts.length === 0 && (
                     <div className="text-center bg-white p-8 rounded-xl shadow-md max-w-lg mx-auto">
                        <h2 className="text-2xl font-bold text-peach-800 mb-4">No Posts Found</h2>
                        <p className="text-slate-600">It looks like there are no blog posts yet. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BlogPage;