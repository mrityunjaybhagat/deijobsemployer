import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CategorySection = ({ categoryId, tagId, title, postLimit = 3, categoryLink }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const [categoryName, setCategoryName] = useState(title || '');

  // Reset posts when filters change
  useEffect(() => {
    setPosts([]);
    setPage(1);
    setHasMore(true);
  }, [categoryId, tagId, postLimit]);

  // Fetch category name dynamically if title not provided
  useEffect(() => {
    const fetchCategoryName = async () => {
      if (!categoryId) return;
      try {
        const res = await axios.get(
          `https://deijobs.in/blog/wp-json/wp/v2/resource_category/${categoryId}`
        );
        setCategoryName(res.data.name);
      } catch (err) {
        console.error('Error fetching category name:', err);
      }
    };

    if (!title) fetchCategoryName();
  }, [categoryId, title]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `https://deijobs.in/blog/wp-json/wp/v2/resources`,
          {
            params: {
              tags: tagId,
              resource_category: categoryId,
              per_page: postLimit,
              page,
              _embed: true,
            },
            signal: controller.signal,
          }
        );

        if (response.data.length < postLimit) setHasMore(false);
        setPosts((prev) => [...prev, ...response.data]);
      } catch (error) {
        if (axios.isCancel(error)) return;
        console.error('Error fetching posts:', error);
        setError('Failed to load posts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
    return () => controller.abort();
  }, [page, categoryId, tagId, postLimit]);

  const loadMore = () => {
    if (hasMore && !loading) setPage((prev) => prev + 1);
  };

  return (
    <section className="category-section blog-row">
      <div className="container mx-auto py-8">
        {categoryName && (
          <div className="card-head">
            <h3 className="">{categoryName}</h3>
            {categoryLink && (
              <a
                href={categoryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline text-sm font-medium"
              >
                View All →
              </a>
            )}
          </div>
        )}

        {loading && posts.length === 0 && <p>Loading posts...</p>}
        {error && <p className="text-red-500 text-center">{error}</p>}
        {!loading && !error && posts.length === 0 && (
          <p className="text-center text-gray-500">No posts found.</p>
        )}

        {!error && posts.length > 0 && (
          <div className="flex flex-wrap gap-6 justify-center blog-row">
            {posts.map((post) => {
              const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

              return (
                <div key={post.id} className="card w-80 bg-white rounded-lg shadow-md overflow-hidden">
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <div className="card-image-wrapper card-image-short">
                      {featuredImage && (
                        <img
                          src={featuredImage}
                          alt={post.title?.rendered || 'Post Image'}
                          className="w-full h-48 object-cover"
                          loading="lazy"
                        />
                      )}
                    </div>
                    <div className="card-body p-4">
                      <div
                        className="card-title text-lg font-semibold mb-2"
                        dangerouslySetInnerHTML={{ __html: post.title?.rendered || 'Untitled' }}
                      />
                      <div
                        className="card-text text-gray-700 text-sm"
                        dangerouslySetInnerHTML={{ __html: post.excerpt?.rendered || '' }}
                      />
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        )}

        {hasMore && !loading && !error && posts.length > 0 && (
          <div className="text-center mt-6">
            {/* <button
              onClick={loadMore}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-60"
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Load More'}
            </button> */}
          </div>
        )}
      </div>
    </section>
  );
};

export default CategorySection;
