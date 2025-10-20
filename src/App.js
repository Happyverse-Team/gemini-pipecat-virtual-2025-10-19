import './App.css';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const happyverseUrl = "https://app-dev.happyverse.ai/ale_vergara_vc_pitch_mentor";
    const targetElement = document.getElementById("happyverse-widget-embed");
    const parentURL = window.location.href;

    if (!targetElement) {
      console.error("Happyverse widget container not found");
      return;
    }

    // Check if iframe already exists to prevent duplicates
    if (targetElement.querySelector('iframe')) {
      return;
    }

    const aspectRatio = 960 / 640;
    targetElement.style.cssText = "width: 100%; max-width: 960px; min-width: 120px; aspect-ratio: 1.5; border-radius: 8px; overflow: hidden; border: 2px solid #ddd; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); margin: 20px auto; display: block;";

    const iframe = document.createElement("iframe");
    iframe.src = happyverseUrl;
    iframe.allow = "microphone; camera; fullscreen; autoplay";
    iframe.style.cssText = "width: 100%; height: 100%; border: none; margin: 0; padding: 0; display: block; object-fit: cover;";
    iframe.title = "Happyverse AI Confidant";
    iframe.allowFullscreen = true;

    const loadingDiv = document.createElement("div");
    loadingDiv.style.cssText = "position: absolute;top: 50%;left: 50%;transform: translate(-50%, -50%);color: #666;font-size: 16px;z-index: 1;";
    loadingDiv.textContent = "Loading Happyverse...";

    targetElement.style.position = "relative";
    targetElement.appendChild(loadingDiv);
    targetElement.appendChild(iframe);

    iframe.addEventListener("load", function() {
      if (loadingDiv.parentNode) {
        loadingDiv.parentNode.removeChild(loadingDiv);
      }
    });

    // Cleanup function
    return () => {
      if (targetElement) {
        targetElement.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="App">
      <header className="header">
        <img src="/happyverse-logo-black.svg" alt="Happyverse" className="logo" />
        <h1>VC Playground</h1>
      </header>

      <main className="main-content">
        <div className="card">
          <h2 className="card-title">Amrit, Village Global</h2>
          <div className="card-content">
            {/* Video feed or content goes here */}
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Alejandra, Bee Partners</h2>
          <div className="card-content">
            <div id="happyverse-widget-embed"></div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>Pitch your idea by joining the room and sharing your 1-pager to get started, and receive immediate feedback</p>
      </footer>
    </div>
  );
}

export default App;
