import './App.css';
import React, { useState, useEffect } from 'react';

function App() {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/comments')
      .then((response) => response.json())
      .then((data) => setComments(data))
      .catch((error) => console.error('Error fetching comments:', error));
  }, []);

  const handlePostComment = () => {
    const newComment = { author: "Anonymous", text};
    fetch('http://localhost:5000/api/comments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newComment),
    })
      .then((response) => response.json())
      .then((data) => {
        setComments([...comments, data]);
        setText('');
      })
      .catch((error) => console.error('Error posting comment:', error));
  };

  return (
    <div className="container">
      <h1>Comment Section</h1>

      <div className="comment-form">
        <textarea placeholder="Write your comment here..." value={text} onChange={(e) => setText(e.target.value)}></textarea>
        <button onClick={handlePostComment}>Post Comment</button>
      </div>

      <div className="comment-list">
        {comments.map((comment) => (
          <div key={comment.id} className="comment">
            <div className="comment-author">{comment.author}</div>
            <p className="comment-text">{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
