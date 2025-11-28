import { useParams, Link } from "react-router-dom";
import { staticBlogPosts } from "./Blog";

const BlogDetail = () => {
  const { postId } = useParams();
  const post = staticBlogPosts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white bg-gray-900">
        <h2 className="text-3xl font-bold mb-4">Post not found</h2>
        <Link to="/blog" className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600 transition">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-22 bg-gray-900 text-white font-SansHeadline max-w-5xl mx-auto">
      <Link
        to="/blog"
        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded transition mb-6 inline-block"
      >
        ← Back to Blog
      </Link>

      <h1 className="text-5xl font-bold mb-4">{post.title}</h1>
      <div className="text-gray-400 text-sm mb-8">
        {post.date} · by {post.author}
      </div>
      <div className="text-gray-200 leading-relaxed whitespace-pre-line mb-10">
        {post.content}
      </div>

      <div className="bg-white/10 p-6 rounded-xl text-gray-300">
        <h2 className="text-2xl font-semibold mb-4">Related Tips & Insights</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Always research before investing in any cryptocurrency.</li>
          <li>Diversify your portfolio to reduce risk.</li>
          <li>Keep track of all your trades for tax purposes.</li>
          <li>Stay updated with the latest market trends.</li>
          <li>Consider both short-term and long-term strategies.</li>
        </ul>
      </div>
    </div>
  );
};

export default BlogDetail;
