import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function EditPost() {
  const router = useRouter();
  const { id } = router.query;
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    category: '',
    tags: '',
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const categories = [
    'Technology',
    'Lifestyle',
    'Travel',
    'Food',
    'Business',
    'Health',
  ];

  useEffect(() => {
    if (id) {
      fetchPost();
    }
  }, [id]);

  const fetchPost = async () => {
    try {
      setFetching(true);
      const response = await axios.get(`/api/posts/${id}`);
      const post = response.data;
      setFormData({
        title: post.title,
        content: post.content,
        author: post.author,
        category: post.category,
        tags: post.tags.join(', '),
      });
    } catch (error) {
      console.error('Error fetching post:', error);
      toast.error('Failed to load post');
      router.push('/');
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.content || !formData.author || !formData.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      const tagsArray = formData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag !== '');

      const postData = {
        title: formData.title,
        content: formData.content,
        author: formData.author,
        category: formData.category,
        tags: tagsArray,
      };

      await axios.put(`/api/posts/${id}`, postData);
      toast.success('Post updated successfully!');
      router.push(`/post/${id}`);
    } catch (error) {
      console.error('Error updating post:', error);
      toast.error('Failed to update post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="loading">Loading post...</div>;
  }

  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push(`/post/${id}`)}
              className="p-2 hover:bg-gray-100 rounded-lg"
              data-testid="back-to-post-btn"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-3xl font-bold">Edit Post</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                {/* Title */}
                <div>
                  <label htmlFor="title" className="block text-base font-semibold mb-2">
                    Title *
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    placeholder="Enter post title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-4 py-2 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    data-testid="edit-title-input"
                  />
                </div>

                {/* Author */}
                <div>
                  <label htmlFor="author" className="block text-base font-semibold mb-2">
                    Author *
                  </label>
                  <input
                    id="author"
                    name="author"
                    type="text"
                    placeholder="Enter author name"
                    value={formData.author}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    data-testid="edit-author-input"
                  />
                </div>

                {/* Category */}
                <div>
                  <label htmlFor="category" className="block text-base font-semibold mb-2">
                    Category *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    data-testid="edit-category-select"
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tags */}
                <div>
                  <label htmlFor="tags" className="block text-base font-semibold mb-2">
                    Tags
                  </label>
                  <input
                    id="tags"
                    name="tags"
                    type="text"
                    placeholder="Enter tags separated by commas (e.g., react, javascript, coding)"
                    value={formData.tags}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    data-testid="edit-tags-input"
                  />
                </div>

                {/* Content */}
                <div>
                  <label htmlFor="content" className="block text-base font-semibold mb-2">
                    Content *
                  </label>
                  <textarea
                    id="content"
                    name="content"
                    placeholder="Write your post content here..."
                    value={formData.content}
                    onChange={handleChange}
                    className="text-editor"
                    data-testid="edit-content-textarea"
                  />
                </div>

                {/* Submit Button */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary"
                    data-testid="update-btn"
                  >
                    {loading ? 'Updating...' : 'Update Post'}
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push(`/post/${id}`)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                    data-testid="cancel-edit-btn"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}