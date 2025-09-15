import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import CreatePost from './components/CreatePost';
import PostDetails from './components/PostDetails';
import './App.css';


function App() {
  const [post, setPost] = useState(null);

  return (
    <Router>
      <Routes>
         <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/create" element={<CreatePost setPost={setPost} />} />
    <Route path="/posted" element={<PostDetails post={post} />} />
      </Routes>
    </Router>
  );
}

export default App;
