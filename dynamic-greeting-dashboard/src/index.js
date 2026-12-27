import ReactDOM from 'react-dom/client';
import './index.css';

// const currentDate=new Date(2026,11,28,12,30,45,25);
const currentDate=new Date();
const currentHour=currentDate.getHours();
const currentMinutes=currentDate.getMinutes();
console.log(currentDate);
console.log(currentHour);
console.log(currentMinutes);

let greeting;
let emoji;
let message;
let cardBackground;
let textColor;

if (currentHour>=5 && currentHour<12){
  greeting = "Good Morning!";
  emoji = "🌅";
  message = "Wake up with purpose. Today is another chance to make your dreams happen!";
  cardBackground = "#FFE5E5";
  textColor = "#A31545";
}
else if (currentHour >= 12 && currentHour < 17) {
  greeting = "Good Afternoon!";
  emoji = "☀️";
  message = "Every small step brings you closer to your goals. Keep pushing forward!";
  cardBackground = "#CCFBF1";
  textColor = "#115E59";
}
else if (currentHour >= 17 && currentHour < 21) {
    greeting = "Good Evening!";
    emoji = "🌇";
    message = "	You've made it through another day. Take a breath and appreciate your progress.";
    cardBackground = "#E9D5FF";
    textColor = "#6B21A8";

}
else {
    greeting = "Good Night!";
    emoji = "🌙";
    message = "Let go of today's worries. Rest well and wake up ready for new opportunities.";
    cardBackground = "#1E293B";
    textColor = "#FFFFFF";

}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
      <div className="dashboard">
        <header className="header">
          <h2>MY DAY.</h2>
          <p>YOUR DAILY COMPANION</p>
        </header>
        <div className="greeting-card"
              style={{
                backgroundColor: cardBackground,
                color: textColor
                }}>
          <h4>A MESSAGE JUST FOR YOU</h4>
          <div className="emoji">
              {emoji}
          </div>
          <h1>{greeting}</h1>
          <p>{message}</p>
          <hr />
          <div className="date-time">
              <div>
                  <h4>DATE</h4>
                  <h3>{currentDate.toLocaleDateString("en-GB")}</h3>
              </div>
              <div>
                  <h4>TIME</h4>
                  <h3>
                      {currentDate.toLocaleTimeString("en-US", {
                          hour: "numeric",
                          minute: "2-digit" 
                      })}
                  </h3>
              </div>
          </div>
          <button className="btn">
              MAKE TODAY AMAZING
          </button>
        </div>
    </div>
);

