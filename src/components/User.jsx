import React from 'react';
import data from './data.json';

function User(pro) {
  return (
    <div className="container mt-4" style={{backgroundColor:"green"}}>
      <h1 className="mb-4 d-flex justify-content-center">User List</h1>
      <div className="row">
        {data.map((user, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100">
              <img
                src="https://images.rawpixel.com/image_social_square/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTAxL3Jhd3BpeGVsb2ZmaWNlMTJfcGhvdG9fb2ZfeW91bmdfaW5kaWFuX2dpcmxfaG9sZGluZ19zdHVkZW50X2JhY19hNDdmMzk1OS0zZDAyLTRiZWEtYTEzOS1lYzI0ZjdhNjEwZGFfMS5qcGc.jpg"
                className="card-img-top"
                alt={user.name}
              />
              <div className="card-body">
                <p className="card-text">
                  <strong>{user.name}</strong> ({user.role})<br />
                  Email: {user.email}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default User;
