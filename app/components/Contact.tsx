export const Contact = () => {
  return (
    <div
      style={{
        width: "600px",
        margin: "40px",
        padding: "25px",
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h2 style={{ fontSize: "24px", fontWeight: "600" }}>
        Thankyou so much for taking the time!
      </h2>
      <p>please provide the below details</p>
      <form
        action=""
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: "30px",
          gap: "10px",
        }}
      >
        <label style={{ fontWeight: 600 }}>First Name</label>
        <input
          type="text"
          name="firstname"
          placeholder="first name"
          style={{
            border: "1px solid #ccc",
            padding: "6px 10px",
            borderRadius: "6px",
          }}
        />

        <label style={{ fontWeight: 600 }}>Last Name</label>
        <input
          type="text"
          name="lastname"
          placeholder="last name"
          style={{
            border: "1px solid #ccc",
            padding: "6px 10px",
            borderRadius: "6px",
          }}
        />

        <label style={{ fontWeight: 600 }}>Address</label>
        <input
          type="text"
          name="address"
          placeholder="address"
          style={{
            border: "1px solid #ccc",
            padding: "6px 10px",
            borderRadius: "6px",
          }}
        />

        <label style={{ fontWeight: 600 }}>Country</label>
        <select>
          <option value="">Select Country</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="UK">UK</option>
          <option value="Canada">Canada</option>
        </select>

        <label style={{ fontWeight: 600 }}>Email ID</label>
        <input
          type="text"
          name="email"
          placeholder="email id"
          required
          style={{
            border: "1px solid #ccc",
            padding: "6px 10px",
            borderRadius: "6px",
          }}
        />

        <label style={{ fontWeight: 600 }}>Phone Number</label>
        <input
          type="text"
          name="firstname"
          placeholder="phone number"
          required
          style={{
            border: "1px solid #ccc",
            padding: "6px 10px",
            borderRadius: "6px",
          }}
        />
      </form>
    </div>
  );
};
