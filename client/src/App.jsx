import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const BASE_URL = "http://localhost:5000/api";
const MAX_CHARS = 200;

function ReplyBox({ parentId, onReplyAdded }) {
  const [replyUser, setReplyUser] = useState("");
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submitReply = async () => {
    if (!replyUser.trim() || !replyText.trim()) return;
    setLoading(true);
    setError("");
    try {
      await axios.post(`${BASE_URL}/comments`, {
        username: replyUser.trim(),
        text: replyText.trim(),
        parentId,
      });
      setReplyUser("");
      setReplyText("");
      onReplyAdded();
    } catch (err) {
      console.error("Failed to post reply:", err);
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const charsLeft = MAX_CHARS - replyText.length;

  return (
    <div className="reply-box">
      <input
        type="text"
        placeholder="Your name"
        value={replyUser}
        onChange={(e) => setReplyUser(e.target.value)}
        className="input-field small"
      />
      <textarea
        placeholder="Write a reply..."
        value={replyText}
        onChange={(e) => {
          if (e.target.value.length <= MAX_CHARS) setReplyText(e.target.value);
        }}
        className="input-field small textarea"
        rows={2}
      />
      <div className="char-row">
        <span className={charsLeft <= 20 ? "char-count warn" : "char-count"}>
          {charsLeft} characters left
        </span>
        <button
          onClick={submitReply}
          disabled={loading || !replyUser.trim() || !replyText.trim()}
          className="btn reply-submit"
        >
          {loading ? "Posting..." : "Post Reply"}
        </button>
      </div>
      {error && <p className="error-msg">{error}</p>}
    </div>
  );
}

function CommentItem({ comment, allComments, onReplyAdded }) {
  const [showReply, setShowReply] = useState(false);
  const [showReplies, setShowReplies] = useState(true);

  const children = allComments.filter(
    (c) => c.parentId && c.parentId.toString() === comment._id.toString()
  );

  const timeStr = new Date(comment.createdAt).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="comment-item">
      <div className="comment-bubble">
        <div className="comment-header">
          <span className="avatar">{comment.username.charAt(0).toUpperCase()}</span>
          <span className="username">{comment.username}</span>
          <span className="timestamp">{timeStr}</span>
        </div>
        <p className="comment-text">{comment.text}</p>
        <div className="comment-actions">
          <button
            className="btn-text"
            onClick={() => setShowReply((prev) => !prev)}
          >
            {showReply ? "Cancel" : "↩ Reply"}
          </button>
          {children.length > 0 && (
            <button
              className="btn-text muted"
              onClick={() => setShowReplies((prev) => !prev)}
            >
              {showReplies
                ? `Hide ${children.length} ${children.length === 1 ? "reply" : "replies"}`
                : `Show ${children.length} ${children.length === 1 ? "reply" : "replies"}`}
            </button>
          )}
        </div>
      </div>

      {showReply && (
        <ReplyBox
          parentId={comment._id}
          onReplyAdded={() => {
            setShowReply(false);
            onReplyAdded();
          }}
        />
      )}

      {showReplies && children.length > 0 && (
        <div className="children-wrapper">
          {children.map((child) => (
            <CommentItem
              key={child._id}
              comment={child}
              allComments={allComments}
              onReplyAdded={onReplyAdded}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [comments, setComments] = useState([]);
  const [username, setUsername] = useState("");
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [postError, setPostError] = useState("");

  const loadComments = async () => {
    setFetchError(false);
    try {
      const res = await axios.get(`${BASE_URL}/comments`);
      setComments(res.data);
    } catch (err) {
      console.error("Could not load comments:", err);
      setFetchError(true);
    }
    setFetching(false);
  };

  useEffect(() => {
    loadComments();
  }, []);

  const handleAddComment = async () => {
    if (!username.trim() || !text.trim()) return;
    setPosting(true);
    setPostError("");
    try {
      await axios.post(`${BASE_URL}/comments`, {
        username: username.trim(),
        text: text.trim(),
        parentId: null,
      });
      setUsername("");
      setText("");
      await loadComments();
    } catch (err) {
      console.error("Failed to post comment:", err);
      setPostError("Could not post your comment. Is the server running?");
    }
    setPosting(false);
  };

  const charsLeft = MAX_CHARS - text.length;
  const topLevel = comments.filter((c) => !c.parentId);

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1 className="app-title">💬 CommentSpace</h1>
        <p className="app-sub">Drop a comment. Start a conversation.</p>
      </header>

      <section className="form-card">
        <h2 className="section-label">Write a Comment</h2>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="input-field"
        />
        <textarea
          placeholder="What do you want to say?"
          value={text}
          onChange={(e) => {
            if (e.target.value.length <= MAX_CHARS) setText(e.target.value);
          }}
          className="input-field textarea"
          rows={4}
        />
        <div className="char-row">
          <span className={charsLeft <= 20 ? "char-count warn" : "char-count"}>
            {charsLeft}/{MAX_CHARS}
          </span>
          <button
            className="btn submit-btn"
            onClick={handleAddComment}
            disabled={posting || !username.trim() || !text.trim()}
          >
            {posting ? "Posting..." : "Post Comment"}
          </button>
        </div>
        {postError && <p className="error-msg">{postError}</p>}
      </section>

      <section className="comments-section">
        <h2 className="section-label">
          {fetching ? "Loading..." : `${topLevel.length} Comment${topLevel.length !== 1 ? "s" : ""}`}
        </h2>

        {fetching ? (
          <div className="spinner-wrapper">
            <div className="spinner"></div>
            <p className="loading-text">Fetching comments...</p>
          </div>
        ) : fetchError ? (
          <div className="error-box">
            <p>⚠️ Could not load comments. Make sure the backend server is running.</p>
            <button className="btn retry-btn" onClick={loadComments}>
              Try Again
            </button>
          </div>
        ) : topLevel.length === 0 ? (
          <p className="empty-text">No comments yet. Be the first to comment!</p>
        ) : (
          topLevel.map((comment) => (
            <CommentItem
              key={comment._id}
              comment={comment}
              allComments={comments}
              onReplyAdded={loadComments}
            />
          ))
        )}
      </section>
    </div>
  );
}
