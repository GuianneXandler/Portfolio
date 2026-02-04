import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function ReviewsSection() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [username, setUsername] = useState("");
  const [content, setContent] = useState("");
  const [editReview, setEditReview] = useState(null);  // State for editing
  const navigate = useNavigate();

  // Fetch feedback from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("reviews");
    if (saved) setFeedbackList(JSON.parse(saved));
    else localStorage.setItem("reviews", JSON.stringify([]));
  }, []);

  // Handle feedback submission
  const submitFeedback = (e) => {
    e.preventDefault();
    if (!username || !content) return;

    const newEntry = {
      id: Date.now(),
      name: username,
      message: content,
      date: new Date().toLocaleString(),
    };

    const updatedList = editReview
      ? feedbackList.map((review) => (review.id === editReview.id ? { ...review, message: content } : review))
      : [...feedbackList, newEntry];

    setFeedbackList(updatedList);
    localStorage.setItem("reviews", JSON.stringify(updatedList));
    setUsername("");
    setContent("");
    setEditReview(null); // Reset after submit
  };

  // Handle deleting a review
  const deleteReview = (id) => {
    const updatedList = feedbackList.filter((review) => review.id !== id);
    setFeedbackList(updatedList);
    localStorage.setItem("reviews", JSON.stringify(updatedList));
  };

  // Handle editing a review
  const editReviewHandler = (review) => {
    setUsername(review.name);
    setContent(review.message);
    setEditReview(review); // Set the review being edited
  };

  return (
    <motion.section className="min-h-screen bg-black px-6 py-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-5xl font-extrabold text-orange-500">
          User <span className="text-orange-400">Feedback</span>
        </h1>
        <p className="mt-3 text-orange-400">Your feedback helps me improve and grow as a developer.</p>
      </div>

      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12">
        {/* Form */}
        <motion.form onSubmit={submitFeedback} className="rounded-2xl border border-orange-500/20 bg-black/40 p-8 shadow-xl shadow-orange-500/20 backdrop-blur-sm">
          <h2 className="mb-6 text-2xl font-bold text-orange-500">{editReview ? "Edit Review" : "Write a Review"}</h2>

          <input
            type="text"
            placeholder="Your Name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mb-4 w-full rounded-lg border border-gray-700 bg-gray-800/70 p-3 text-orange-300 placeholder-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />

          <textarea
            rows={4}
            placeholder="Tell us what you think..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="mb-6 w-full rounded-lg border border-gray-700 bg-gray-800/70 p-3 text-orange-300 placeholder-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />

          <button type="submit" className="w-full py-3 font-bold text-white rounded-lg bg-orange-500 transition hover:bg-orange-600">
            {editReview ? "Update Review" : "Submit Review"}
          </button>
        </motion.form>

        {/* Reviews List */}
        <div className="flex flex-col justify-center">
          {feedbackList.length === 0 ? (
            <p className="text-center italic text-orange-400">No feedback yet. Be the first!</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-6">
              {feedbackList.map((review) => (
                <motion.div
                  key={review.id}
                  className="cursor-pointer rounded-xl border border-gray-700 bg-black/40 p-6 transition hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/20"
                  whileHover={{ scale: 1.03 }}
                  onClick={() => navigate(`/reviews/${review.id}`)}
                >
                  <h3 className="text-xl font-bold text-orange-500">{review.name}</h3>
                  <p className="mt-2 line-clamp-3 text-orange-300">{review.message}</p>
                  <p className="mt-3 text-sm text-orange-400">{review.date}</p>

                  {/* Edit and Delete buttons */}
                  <div className="mt-4 flex space-x-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent triggering the onClick to navigate
                        editReviewHandler(review);
                      }}
                      className="text-orange-400 hover:text-orange-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteReview(review.id);
                      }}
                      className="text-red-400 hover:text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
