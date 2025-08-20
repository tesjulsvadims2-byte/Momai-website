
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { BlogPost } from '../types';
import { getPostsByCategory } from '../services/posts';
import BlogPostCard from '../components/BlogPostCard';

const CategoryPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [categoryName, setCategoryName] = useState('');

    useEffect(() => {
        const fetchCategoryPosts = async () => {
            if (!slug) return;
            setLoading(true);
            setError(null);
            try {
                const fetchedPosts = await getPostsByCategory(slug);
                setPosts(fetchedPosts);
                const formattedName = slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                setCategoryName(formattedName);
            } catch (err) {
                setError('Failed to load posts for this category.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchCategoryPosts();
    }, [slug]);
    
    const pageTitle = categoryName || `Category: ${slug}`;

    return (
        <div className="bg-latte py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <p className="text-peach-600 font-semibold mb-2">Browsing Category</p>
                    <h1 className="text-4xl md:text-5xl font-bold text-peach-700 mb-4 capitalize">
                        <span className="hand-drawn">{pageTitle}</span>
                    </h1>
                    <Link to="/blog" className="text-slate-600 hover:text-peach-700">&larr; Back to all posts</Link>
                </div>

                {loading && <p className="text-center">Loading posts...</p>}
                {error && <p className="text-center text-red-500">{error}</p>}
                
                {!loading && !error && posts.length > 0 && (
                     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map(post => (
                            <BlogPostCard key={post.id} post={post} />
                        ))}
                    </div>
                )}

                {!loading && !error && posts.length === 0 && (
                    <div className="text-center bg-white p-8 rounded-xl shadow-md max-w-lg mx-auto">
                        <h2 className="text-2xl font-bold text-peach-800 mb-4">No Posts Found</h2>
                        <p className="text-slate-600">It looks like there are no posts in this category yet. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryPage;