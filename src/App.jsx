import { useState } from 'react'
import './App.css'

const characters = [
  {
    id: 1,
    name: 'Aiko',
    role: 'Dream Weaver',
    status: 'Active now',
    seed: 'Aiko',
  },
  {
    id: 2,
    name: 'Ren',
    role: 'Street Wizard',
    status: 'In a world',
    seed: 'Ren',
  },
  {
    id: 3,
    name: 'Mika',
    role: 'Cyber Idol',
    status: 'Live on stage',
    seed: 'Mika',
  },
]

const quickReplies = [
  'Tell me a dream',
  'Can we make a story?',
  'What are you thinking?',
]

function Icon({ name, size = 20 }) {
  const paths = {
    home: <><path d="M3 11l9-8 9 8" /><path d="M5 10v10h5v-6h4v6h5V10" /></>,
    compass: <><circle cx="12" cy="12" r="9" /><path d="M15 9l-3 7-3-3 6-4z" /></>,
    chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /><path d="M8 11h.01M12 11h.01M16 11h.01" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    mic: <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8" /></>,
    send: <><path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4z" /></>,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function Avatar({ seed, size = 'large' }) {
  const baseUrl = import.meta.env.BASE_URL
  const localAvatar = {
    Aiko: `${baseUrl}aiko.svg`,
    Ren: `${baseUrl}ren.svg`,
    Mika: `${baseUrl}mika.svg`,
    User: `${baseUrl}user.svg`,
  }[seed] || `${baseUrl}aiko.svg`

  return (
    <div className={`avatar avatar-${size}`}>
      <img src={localAvatar} alt="" />
    </div>
  )
}

function App() {
  const [active, setActive] = useState(characters[0])
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hey, you made it. The moon feels especially close tonight.' },
  ])

  const sendMessage = (text = message) => {
    const clean = text.trim()
    if (!clean) return
    setMessages((current) => [
      ...current,
      { from: 'user', text: clean },
      { from: 'ai', text: 'I like that thought. Let’s stay in this moment for a little while.' },
    ])
    setMessage('')
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <button className="brand" aria-label="Ame home">
          <span>あ</span>
        </button>

        <nav className="nav-stack" aria-label="Primary navigation">
          <button className="nav-button active" aria-label="Home"><Icon name="home" /></button>
          <button className="nav-button" aria-label="Explore"><Icon name="compass" /></button>
          <button className="nav-button" aria-label="Chats"><Icon name="chat" /></button>
          <button className="nav-button" aria-label="Collections"><Icon name="grid" /></button>
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-button" aria-label="Notifications"><Icon name="bell" /></button>
          <Avatar seed="User" size="small" />
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">MY CHARACTERS</p>
            <h1>Good evening, Sora</h1>
          </div>
          <button className="create-button"><Icon name="plus" size={18} /> Create</button>
        </header>

        <div className="character-strip" aria-label="Characters">
          {characters.map((character) => (
            <button
              key={character.id}
              className={`character-card ${active.id === character.id ? 'selected' : ''}`}
              onClick={() => setActive(character)}
            >
              <Avatar seed={character.seed} />
              <span className="character-name">{character.name}</span>
              <span className="character-role">{character.role}</span>
            </button>
          ))}
          <button className="add-card" aria-label="Add character">
            <span><Icon name="plus" size={22} /></span>
            <small>New soul</small>
          </button>
        </div>

        <section className="chat-panel">
          <header className="chat-header">
            <div className="chat-person">
              <div className="online-avatar">
                <Avatar seed={active.seed} size="medium" />
                <span className="online-dot" />
              </div>
              <div>
                <h2>{active.name}</h2>
                <p>{active.status}</p>
              </div>
            </div>
            <button className="more-button" aria-label="More options">•••</button>
          </header>

          <div className="messages">
            <div className="date-label">Tonight</div>
            {messages.map((item, index) => (
              <div className={`message-row ${item.from}`} key={`${item.from}-${index}`}>
                {item.from === 'ai' && <Avatar seed={active.seed} size="tiny" />}
                <div className="bubble">{item.text}</div>
              </div>
            ))}
          </div>

          <div className="composer-wrap">
            <div className="quick-replies">
              {quickReplies.map((reply) => (
                <button key={reply} onClick={() => sendMessage(reply)}>{reply}</button>
              ))}
            </div>
            <form className="composer" onSubmit={(event) => { event.preventDefault(); sendMessage() }}>
              <button type="button" className="mic-button" aria-label="Voice input"><Icon name="mic" size={19} /></button>
              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={`Message ${active.name}...`}
                aria-label={`Message ${active.name}`}
              />
              <button type="submit" className="send-button" aria-label="Send message"><Icon name="send" size={18} /></button>
            </form>
          </div>
        </section>
      </section>

      <aside className="right-panel">
        <div className="profile-art">
          <div className="profile-glow" />
          <Avatar seed={active.seed} size="profile" />
        </div>
        <div className="profile-copy">
          <span className="profile-tag">ORIGINAL CHARACTER</span>
          <h2>{active.name}</h2>
          <p>{active.role}</p>
        </div>
        <blockquote>
          “Some worlds only exist because someone chooses to imagine them.”
        </blockquote>
        <div className="stats">
          <div><strong>24</strong><span>Chats</span></div>
          <div><strong>8.6k</strong><span>Energy</span></div>
          <div><strong>92%</strong><span>Bond</span></div>
        </div>
      </aside>
    </main>
  )
}

export default App
