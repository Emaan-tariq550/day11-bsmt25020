import React, { useContext } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Main = () => {
  const { onSent, recentPrompt, showResult, loading, resultData, input, setInput } =
    useContext(Context);

  const cards = [
    "Suggest beautiful places to see on an upcoming road trip",
    "Briefly summarize this concept: urban planning",
    "Brainstorm team bonding activities for our work retreat",
    "Improve the readability of the following code",
  ];

  return (
    <div className="main">
      <div className="nav">
        <p>Gemini Clone</p>
        <span className="icon nav-user">{assets.user_icon}</span>
      </div>

      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p><span>Hello, Dev.</span></p>
              <p>How can I help you today?</p>
            </div>

            <div className="cards">
              {cards.map((text, i) => (
                <div key={i} className="card" onClick={() => onSent(text)}>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="result">
            <div className="result-title">
              <span className="icon">{assets.user_icon}</span>
              <p>{recentPrompt}</p>
            </div>
            <div className="result-data">
              <span className="icon">{assets.gemini_icon}</span>
              {loading ? (
                <div className="loader">
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
              )}
            </div>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Enter a prompt here"
              onKeyDown={(e) => {
                if (e.key === "Enter" && input) onSent();
              }}
            />
            <div>
              <span className="icon">{assets.gallery_icon}</span>
              <span className="icon">{assets.mic_icon}</span>
              {input ? (
                <span className="icon" onClick={() => onSent()}>
                  {assets.send_icon}
                </span>
              ) : null}
            </div>
          </div>
          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so double-check its responses.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;