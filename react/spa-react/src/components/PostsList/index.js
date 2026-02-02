import React from 'react'
import './index.css';

//{posts} is prop obj
export default function PostsList({posts}) {
  return (
    <div className="postList">
        {posts.map(post => (
            <div className='single-post' key={post.id}>{post.title}</div>
        ))}
    </div>
  )
}