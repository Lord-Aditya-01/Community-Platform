import "../styles/food.css";

export default function Food() {
  const foodList = [
    {
      id: 1,
      name: "Rice & Dal",
      quantity: "20 plates",
      location: "City Center",
      provider: "Community Kitchen",
    },
    {
      id: 2,
      name: "Vegetable Meals",
      quantity: "15 plates",
      location: "North Zone",
      provider: "Local NGO",
    },
    {
      id: 3,
      name: "Packed Lunch",
      quantity: "10 packets",
      location: "College Area",
      provider: "Student Group",
    },
  ];

  return (
    <div className="food-page">
      {/* HEADER */}
      <div className="food-header">
        <h1>🍽️ Food Management</h1>
        <p>
          Help reduce hunger by donating surplus food or requesting meals for
          those in need.
        </p>
      </div>

      {/* ACTIONS */}
      <div className="food-actions">
        <div className="action-card donate">
          <h3>Donate Food</h3>
          <p>Share surplus food with people who need it.</p>
          <button>Donate Now</button>
        </div>

        <div className="action-card request">
          <h3>Request Food</h3>
          <p>Request food support for yourself or others.</p>
          <button>Request Food</button>
        </div>
      </div>

      {/* LISTINGS */}
      <h2 className="section-title">Available Food</h2>

      <div className="food-list">
        {foodList.map((item) => (
          <div key={item.id} className="food-card">
            <h3>{item.name}</h3>
            <p><strong>Quantity:</strong> {item.quantity}</p>
            <p><strong>Location:</strong> {item.location}</p>
            <p className="provider">Provided by {item.provider}</p>
            <button>Request</button>
          </div>
        ))}
      </div>
    </div>
  );
}
