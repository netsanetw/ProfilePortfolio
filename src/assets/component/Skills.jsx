import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faMobileAlt, faTasks } from '@fortawesome/free-solid-svg-icons';

const Skills = () => {
  return (
    <div className='text-white'>
      <div>
        <h1>Skills</h1>
        <p>specialized in frontend/backend development with focus on react and node ecosystems and project managment</p>
      </div>
      <div>
      <div>
          <FontAwesomeIcon icon={faCode} className="text-blue-500 text-2xl" />
          <h1>React/node development</h1>
          <p></p>
      </div>
      <div>
                <FontAwesomeIcon icon={faMobileAlt} className="text-blue-500 text-2xl" />
          <h1>Reposive design</h1>
          <p>ensuring seamless experience across all devices and screen size</p>
      </div>
      <div>
          <FontAwesomeIcon icon={faTasks} className="text-blue-500 text-2xl" />
          <h1>project managment</h1>
          <p>project assisting and managing</p>
      </div>
      
      </div>
    </div>
  )
}

export default Skills