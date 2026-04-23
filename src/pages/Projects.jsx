import React from 'react';

function Projects() {
  const projectList = [
    {
      title: "Data View",
      description: "A full-stack stock analysis platform enabling users to analyze stocks using multiple technical indicators and historical data.",
      techStack: "React.js, TypeScript, FastAPI, PostgreSQL",
      github: "https://github.com/Vaideesh-k/Data_View"
    },
    {
      title: "ERC20 To Solana Token Bridge",
      description: "A cross-chain bridge that enables users to lock ERC-20 tokens on Ethereum and mint equivalent tokens on Solana.",
      techStack: "React.js, Solidity, Node.js, Tailwind CSS",
      github: "https://github.com/Vaideesh-k/ERC20ToSolBridge"
    },
    {
      title: "Predicting Employee Attrition",
      description: "Developed a two-step machine learning pipeline to predict employee attrition and estimate future salaries.",
      techStack: "Python, scikit-learn, pandas, XGBoost",
      github: "https://github.com/Vaideesh-k/Predicting-Employee-Attrition-and-Salary"
    }
  ];

  return (
    <div id="projects">
      <div className="container">
        <h1 className="sub-title">My Projects</h1>
        <div className="work-list">
          {projectList.map((proj, index) => (
            <div className="work" key={index}>
              <div className="layer">
                <h3>{proj.title}</h3>
                <p><strong>Stack:</strong> {proj.techStack}</p>
                <p>{proj.description}</p>
                <a className="btn btn2" href={proj.github} target="_blank" rel="noopener noreferrer">View on GitHub</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;