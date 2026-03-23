import React from 'react'
import './App.css'

function App() {
  const usuario = {
    nombre: "Argenis Paolo Salazar Sihuay",
    rol: "Fullstack Developer",
    bio: "Apasionado por la tecnología y el despliegue en la nube.",
    skills: ["React", "Node.js", "PostgreSQL"]
  }

  return (
    <div className="main-container">
      <div className="profile-card">
        <img 
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
          alt="Avatar" 
          className="profile-avatar" 
        />
        <h1 className="profile-name">{usuario.nombre}</h1><br/>
        <p className="profile-rol">{usuario.rol}</p>
        
        <p className="profile-bio">{usuario.bio}</p>

        <div className="skills-grid">
          {usuario.skills.map(skill => (
            <span key={skill} className="skill-tag">{skill}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App