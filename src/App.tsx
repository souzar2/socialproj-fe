import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

interface Post {
  id: number
  user: string
  image: string
  caption: string
}

function App() {
  const [posts] = useState<Post[]>([
    {
      id: 1,
      user: "arthur_dev",
      image: heroImg,
      caption: "Primeiro post no meu feed 🚀"
    },
    {
      id: 1,
      user: "arthur_dev",
      image: heroImg,
      caption: "Primeiro post no meu feed 🚀"
    }
  ])

  return (
    <div className="feed">
      {posts.map(post => (
        <div key={post.id} className="post">
          <div className="post-header">
            <strong>@{post.user}</strong>
          </div>
          <img src={post.image} alt={post.caption} className="post-image" />
          <div className="post-caption">
            <p><strong>@{post.user}</strong> {post.caption}</p>
          </div>
          <div className="post-actions">
            <button>❤️ Curtir </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default App