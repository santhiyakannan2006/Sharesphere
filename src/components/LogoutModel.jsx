function LogoutModel({isOpen, onYes, onNo}) {

  if (!isOpen) {
    return null;
  }

  return (
    <div className="logout-overlay">

      <div className="logout-box">

        <h2>Logout Confirmation</h2>

        <p>Are you sure you want to logout?</p>

        <div className="logout-buttons">

          <button className="yes-btn" onClick={onYes}>
            Yes
          </button>

          <button className="no-btn" onClick={onNo}>
            No
          </button>

        </div>

      </div>

    </div>
  );
}

export default LogoutModel;