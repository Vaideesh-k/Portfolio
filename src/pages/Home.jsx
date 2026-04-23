import React, { useState } from 'react';

function Home() {
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <div>
      <section className="hero-section">
        <h2 id="text">Hello, I'm <span>Vaideesh K</span></h2>
        <p className="hero-subtitle">Artificial Intelligence Engineering Student</p>
      </section>

      <div id="about">
        <div className="container">
          <div className="row">
            <div className="about-col-1">
              {/* Place your image in the public folder and reference it here, e.g., "/images/profile.jpg" */}
              <img src="./images/profile.png" alt="Profile Picture" className="profile-pic" />
            </div>
            <div className="about-col-2">
              <h1 className="sub-title">About Me</h1>
              <p>
                I am a passionate engineering student graduating in 2027, highly motivated to work in the fields of Artificial Intelligence and Blockchain. Eager to learn and innovate, I'm excited to bring energy, technical skills, and a growth mindset to forward-thinking teams in the Web3 and AI space.
              </p>

              <h2 className="section-heading">Research Interests</h2>
              <p>
                My research and professional interests revolve around impactful solutions involving smart contracts, decentralized systems, neural networks, and intelligent automation.
              </p>

              <div className="tab-titles">
                <p className={`tab-links ${activeTab === 'skills' ? 'active-link' : ''}`} onClick={() => setActiveTab('skills')}>Skills</p>
                <p className={`tab-links ${activeTab === 'details' ? 'active-link' : ''}`} onClick={() => setActiveTab('details')}>Personal Details</p>
              </div>

              {activeTab === 'skills' && (
                <div className="tab-contents active-tab" id="skills">
                  <ul>
                    <li><span>Languages</span><br />C, Python, JavaScript, TypeScript, Solidity, HTML, CSS, SQL, Rust</li>
                    <li><span>Frameworks & Libraries</span><br />React.js, Tailwind CSS, Node.js, Express.js, scikit-learn, pandas, Web3.js</li>
                    <li><span>Tools</span><br />GitHub, VS Code, Postman, Hardhat, Remix IDE, Metamask</li>
                  </ul>
                </div>
              )}

              {activeTab === 'details' && (
                <div className="tab-contents active-tab" id="details">
                  <ul>
                    <li><span>Name:</span> Vaideesh K</li>
                    <li><span>Phone:</span> +91 86603 97895</li>
                    <li><span>Personal Email:</span> vaideeshk.acad@gmail.com</li>
                    <li><span>College Email:</span> se23uari128@mahindrauniversity.edu.in</li>
                    <li><span>Education:</span> B.Tech in Artificial Intelligence, Mahindra University (Graduating 2027)</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;