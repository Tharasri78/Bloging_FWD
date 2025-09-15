import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePost = ({ setPost }) => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  
  function handleImageChange(e) {
    const file = e.target.files[0]; 
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);     
        setPreview(reader.result);   
      };
      reader.readAsDataURL(file); 
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (image && title && description) {
      setPost({ image, title, description });
      navigate('/posted');
    } else {
      alert('Please fill all fields and select an image');
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '50px auto' }}>
      <h2>Create a Post</h2>
      <input type="file" accept="image/*" onChange={handleImageChange} required /><br />
      {preview && <img src={preview} alt="Preview" width={200} style={{ margin: '10px 0' }} />}
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      /><br />
      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
      /><br />
      <button>Post</button>
    </form>
  );
};

export default CreatePost;
