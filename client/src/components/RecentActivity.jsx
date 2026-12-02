import "../styles/RecentActivity.css";

function RecentActivity() {

  const activities = [
    "Asked about KYC Verification",
    "Viewed Home Loan Policy",
    "Updated Profile Information",
    "Checked Fixed Deposit Interest Rates",
    "Started AI Banking Chat"
  ];

  return (
    <div className="recent-activity">

      <h2>Recent Activity</h2>

      <ul>

        {activities.map((item,index)=>(
          <li key={index}>
            {item}
          </li>
        ))}

      </ul>

    </div>
  );
}

export default RecentActivity;