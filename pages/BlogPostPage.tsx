
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { BlogPost } from '../types';
import { getPostBySlug } from '../services/posts';

const BlogPostPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPost = async () => {
            if (!slug) return;
            setLoading(true);
            try {
                const fetchedPost = await getPostBySlug(slug);
                if (fetchedPost) {
                    setPost(fetchedPost);
                } else {
                    setError('Post not found.');
                }
            } catch (err) {
                setError('Failed to load the post. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [slug]);

    if (loading) {
        return <div className="text-center py-20">Loading post...</div>;
    }

    if (error) {
        return <div className="text-center py-20 text-red-500">{error}</div>;
    }

    if (!post) {
        return <div className="text-center py-20">Post not found.</div>;
    }

    return (
        <div className="bg-white py-16">
            <div className="container mx-auto px-4 max-w-3xl">
                <article>
                    <header className="mb-8 text-center">
                        <div className="mb-4">
                            {post.categories.map(cat => (
                                <Link key={cat} to={`/category/${cat.toLowerCase().replace(/ /g, '-')}`} className="text-peach-600 font-semibold text-sm uppercase tracking-wider mr-2">
                                    {cat}
                                </Link>
                            ))}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-peach-800 mb-4">
                            {post.title}
                        </h1>
                        <p className="text-slate-500">Published on {post.date}</p>
                    </header>
                    
                    <img src={post.imageUrl} alt={post.title} className="w-full h-auto rounded-2xl shadow-lg mb-8" />

                    <div 
                        className="prose lg:prose-xl max-w-none text-slate-800"
                        dangerouslySetInnerHTML={{ __html: post.content }} 
                    />

                    <div className="text-center mt-12 border-t border-peach-100 pt-8">
                        <Link to="/blog" className="btn-mom px-6 py-3 rounded-full text-white font-bold shadow-md">
                            &larr; Back to Blog
                        </Link>
                    </div>
                </article>
            </div>
        </div>
    );
};

export default BlogPostPage;