import Navbar from "./components/Navbar"
import Element from "./components/element"
import './index.css'

const App = () => {
  return (
    <>
      <head>
        <title>Portfolio</title>
      </head>
      <body>
        <div className = "container-fluid text-center">
          <div className="row">
            <div className = "col-2 vh-100 position-fixed" id="sidebar">
              <nav className = "nav nav-pills flex-column ">
                <a className = "nav-link active" href="#intro">Intro</a>
                <a className = "nav-link" href="#interests">Interests</a>
                <a className = "nav-link" href="#education">Education</a>
                <a className = "nav-link" href="#skills">Skills</a>
                <a className = "nav-link" href="#projects">Projects</a>
                <a className = "nav-link" href="#experience">Professional Experience</a>
                <a className = "nav-link" href="#volunteering">Volunteering</a>
                {/* Have the music play pause skip in bottom*/}
              </nav>
            </div>

            <div className = "col-8 offset-3" id="content">
              <h1>John Doe</h1>
              
              <div id="intro">
                <h2>Intro</h2>
                <p>This is my intro</p>
                <div>
                  <h3>Interests</h3>
                  <p>These are my interests</p>
                </div>
              </div>

              <div id="education">
                <h2>Education</h2>
                <p>This is my education</p>
              </div>

              <div id="skills">
                <h2>Skills</h2>
                <p>These are my skills</p>
              </div>

              <div id="projects">
                <h2>Projects</h2>
                <p>These are my projects</p>
              </div>

              <div id="experience">
                <h2>Professional Experience</h2>
                <p>This is my professional experience</p>
              </div>

              <div id="volunteering">
                <h2>Volunteering</h2>
                <p>This is my volunteering experience</p>
              </div>
              
            </div>
          </div>
        </div>
        <footer></footer>
      </body>
    </>
  )
}

export default App