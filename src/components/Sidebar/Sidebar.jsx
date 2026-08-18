import React, { useContext, useState } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);
  const { onSent, prevPrompts, setRecentPrompt, newChat } = useContext(Context);

  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };

  return (
    <div className={`sidebar ${extended ? "" : "collapsed"}`}>
      <div className="top">
        <div className="icon menu" onClick={() => setExtended((prev) => !prev)}>
          {assets.menu_icon}
        </div>

        <div onClick={() => newChat()} className="new-chat">
          <span className="icon">{assets.plus_icon}</span>
          {extended && <p>New Chat</p>}
        </div>

        {extended && (
          <div className="recent">
            <p className="recent-title">Recent</p>
            {prevPrompts.map((item, index) => (
              <div onClick={() => loadPrompt(item)} key={index} className="recent-entry">
                <span className="icon">{assets.message_icon}</span>
                <p>{item.slice(0, 22)}...</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bottom">
        <div className="bottom-item recent-entry">
          <span className="icon">{assets.question_icon}</span>
          {extended && <p>Help</p>}
        </div>
        <div className="bottom-item recent-entry">
          <span className="icon">{assets.history_icon}</span>
          {extended && <p>Activity</p>}
        </div>
        <div className="bottom-item recent-entry">
          <span className="icon">{assets.setting_icon}</span>
          {extended && <p>Settings</p>}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;