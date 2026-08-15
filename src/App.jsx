import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="app">
      <h1>My Skill Cards</h1>

      <div className="cards">
        <Card title="React" />
        <Card title="JavaScript" />
        <Card title="HTML" />
        <Card title="CSS" />
      </div>
    </div>
  )
}

function Card({ title }) {
  const [liked, setLiked] = useState(false)

  return (
    <div className="card">
      <h2>{title}</h2>

      <p className={liked ? 'liked' : 'not-liked'}>
        {liked ? 'Liked ❤️' : 'Not Liked ♡'}
      </p>

      <button onClick={() => setLiked(!liked)}>
        {liked ? 'Unlike' : 'Like'}
      </button>
    </div>
  )
}

export default App