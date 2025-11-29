// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';

// // react-bootstrap
// import { ListGroup, Dropdown } from 'react-bootstrap';

// // project import
// import ChatList from './ChatList';

// // assets
// import profile from '../../../../assets/images/profile.png';

// const NavRight = () => {
//   const [listOpen, setListOpen] = useState(false);
//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/auth/signin-1');
//   };
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const savedUser = localStorage.getItem('user');
//     if (savedUser) {
//       setUser(JSON.parse(savedUser));
//     }
//   }, []);

//   return (
//     <React.Fragment>
//       <ListGroup as="ul" bsPrefix=" " className="navbar-nav ml-auto">
//         <ListGroup.Item as="li" bsPrefix=" ">
//           <Dropdown align="end" className="drp-user">
//             <Dropdown.Toggle as={Link} variant="link" to="#" id="dropdown-basic">
//               <img src={profile} className="img-radius wid-40" alt="User Profile" />
//             </Dropdown.Toggle>
//             <Dropdown.Menu align="end" className="profile-notification">
//               <div className="pro-head">
//                 <img src={profile} className="img-radius" alt="User Profile" />
//                 <span>Gandhi TVS</span>
//                 <Link to="#" className="dud-logout" title="Logout">
//                   <i className="feather icon-log-out" />
//                 </Link>
//               </div>
//               <ListGroup as="ul" bsPrefix=" " variant="flush" className="pro-body">
//                 <ListGroup.Item as="li" bsPrefix=" ">
//                   <Link to="#" className="dropdown-item" onClick={handleLogout} style={{ cursor: 'pointer' }}>
//                     <i className="feather icon-log-out" /> Logout
//                   </Link>
//                 </ListGroup.Item>
//               </ListGroup>
//             </Dropdown.Menu>
//           </Dropdown>
//         </ListGroup.Item>
//       </ListGroup>
//       <ChatList listOpen={listOpen} closed={() => setListOpen(false)} />
//     </React.Fragment>
//   );
// };
// export default NavRight;

// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { ListGroup, Dropdown } from 'react-bootstrap';
// import ChatList from './ChatList';
// import profile from '../../../../assets/images/profile.png';

// const NavRight = () => {
//   const [listOpen, setListOpen] = useState(false);
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const savedUser = localStorage.getItem('user');
//     if (savedUser) setUser(JSON.parse(savedUser));
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/auth/signin-1');
//   };

//   return (
//     <>
//       <ListGroup as="ul" bsPrefix=" " className="navbar-nav ml-auto">
//         <ListGroup.Item as="li" bsPrefix=" ">
//           <Dropdown align="end" className="drp-user">
//             <Dropdown.Toggle as={Link} variant="link" to="#" id="dropdown-basic">
//               <img src={profile} className="img-radius wid-40" alt="User Profile" />
//             </Dropdown.Toggle>
//             <Dropdown.Menu align="end" className="profile-notification">
//               <div className="pro-head">
//                 <img src={profile} className="img-radius" alt="User Profile" />
//                 <div>
//                   <span style={{ fontWeight: 600, display: 'block' }}>{user?.name || 'User'}</span>
//                   <small style={{ fontSize: 12, color: '#fff', fontWeight: 700 }}>{user?.branch?.name || ''}</small>
//                 </div>
//                 <Link to="#" className="dud-logout" title="Logout" onClick={handleLogout}>
//                   <i className="feather icon-log-out" />
//                 </Link>
//               </div>
//               <ListGroup as="ul" bsPrefix=" " variant="flush" className="pro-body">
//                 <ListGroup.Item as="li" bsPrefix=" ">
//                   <Link to="#" className="dropdown-item" onClick={handleLogout} style={{ cursor: 'pointer' }}>
//                     <i className="feather icon-log-out" /> Logout
//                   </Link>
//                 </ListGroup.Item>
//               </ListGroup>
//             </Dropdown.Menu>
//           </Dropdown>
//         </ListGroup.Item>
//       </ListGroup>
//       <ChatList listOpen={listOpen} closed={() => setListOpen(false)} />
//     </>
//   );
// };

// export default NavRight;

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ListGroup, Dropdown } from 'react-bootstrap';
import ChatList from './ChatList';
import profile from '../../../../assets/images/profile.png';

const NavRight = () => {
  const [listOpen, setListOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogout = (e) => {
    e?.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/auth/signin-1', { replace: true });
  };

  return (
    <>
      <ListGroup as="ul" bsPrefix=" " className="navbar-nav ml-auto">
        <ListGroup.Item as="li" bsPrefix=" ">
          <Dropdown align="end" className="drp-user">
            <Dropdown.Toggle as={Link} variant="link" to="#" id="dropdown-basic">
              <img src={profile} className="img-radius wid-40" alt="User Profile" />
            </Dropdown.Toggle>

            <Dropdown.Menu align="end" className="profile-notification">
              <div className="pro-head">
                <img src={profile} className="img-radius" alt="User Profile" />
                <div>
                  <span style={{ fontWeight: 600, display: 'block' }}>{user?.name || 'User'}</span>
                  <small style={{ fontSize: 12, color: '#fff', fontWeight: 700 }}>{user?.branch?.name || ''}</small>
                </div>
                <button
                  type="button"
                  className="dud-logout"
                  title="Logout"
                  onClick={handleLogout}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <i className="feather icon-log-out" />
                </button>
              </div>

              <ListGroup as="ul" bsPrefix=" " variant="flush" className="pro-body">
                <ListGroup.Item as="li" bsPrefix=" ">
                  <Link to="#" className="dropdown-item" onClick={handleLogout} style={{ cursor: 'pointer' }}>
                    <i className="feather icon-log-out" /> Logout
                  </Link>
                </ListGroup.Item>
              </ListGroup>
            </Dropdown.Menu>
          </Dropdown>
        </ListGroup.Item>
      </ListGroup>

      <ChatList listOpen={listOpen} closed={() => setListOpen(false)} />
    </>
  );
};

export default NavRight;
