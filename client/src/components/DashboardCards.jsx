import {
  FaFileAlt,
  FaRobot,
  FaComments,
  FaUserCircle
} from "react-icons/fa";

import "../styles/DashboardCards.css";

function DashboardCards() {

  const cards = [
    {
      title: "Policies",
      value: "250+",
      icon: <FaFileAlt />,
    },
    {
      title: "AI Chats",
      value: "18",
      icon: <FaRobot />,
    },
    {
      title: "Chat History",
      value: "35",
      icon: <FaComments />,
    },
    {
      title: "Profile",
      value: "90%",
      icon: <FaUserCircle />,
    },
  ];

  return (
    <div className="cards-container">

      {cards.map((card, index) => (

        <div className="dashboard-card" key={index}>

          <div className="card-icon">
            {card.icon}
          </div>

          <div>
            <h3>{card.value}</h3>
            <p>{card.title}</p>
          </div>

        </div>

      ))}

    </div>
  );
}

export default DashboardCards;