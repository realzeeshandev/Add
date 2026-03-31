import "./Add.css";

export default function Add() {
  return (
    <div className="container">
      <h2>Select Your Plan</h2>

      <label className="radio-card">
        <input type="radio" name="plan" defaultChecked />
        <span className="custom-radio"></span>
        <div className="content">
          <h3>Basic</h3>
          <p>$10 / month</p>
        </div>
      </label>

      <label className="radio-card">
        <input type="radio" name="plan" />
        <span className="custom-radio"></span>
        <div className="content">
          <h3>Standard</h3>
          <p>$20 / month</p>
        </div>
      </label>

      <label className="radio-card">
        <input type="radio" name="plan" />
        <span className="custom-radio"></span>
        <div className="content">
          <h3>Premium</h3>
          <p>$30 / month</p>
        </div>
      </label>
    </div>
  );
}