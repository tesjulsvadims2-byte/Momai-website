
import React from 'react';
import { Link } from 'react-router-dom';
import type { BlogPost } from '../types';
import { ArrowRightSmallIcon } from './icons';

interface BlogPostCardProps {
    post: BlogPost;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ post }) => {
    return (
        <article className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow flex flex-col">
            <Link to={`/blog/${post.slug}`} className="block h-48 bg-peach-200 relative overflow-hidden">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4">
                    {post.categories.length > 0 && (
                        <span className="text-white text-sm font-medium">{post.categories[0]}</span>
                    )}
                </div>
            </Link>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-peach-700 mb-3 flex-grow">
                    <Link to={`/blog/${post.slug}`} className="hover:text-peach-500 transition-colors">
                        {post.title}
                    </Link>
                </h3>
                <p className="text-slate-600 mb-4 h-20 overflow-hidden">{post.excerpt}</p>
                <div className="flex justify-between items-center mt-auto">
                    <span className="text-sm text-slate-500">{post.date}</span>
                    <Link to={`/blog/${post.slug}`} className="text-peach-600 font-medium text-sm flex items-center">
                        Read More
                        <ArrowRightSmallIcon className="w-4 h-4 ml-1" />
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default BlogPostCard;