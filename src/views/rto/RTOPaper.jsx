// import React, { useState, useEffect } from 'react';
// import { CBadge, CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/react';
// import { axiosInstance, getDefaultSearchFields, SearchOutlinedIcon, showError, useTableFilter } from 'utils/tableImports';
// import '../../css/invoice.css';
// import '../../css/table.css';
// import KYCDocuments from './KYCDocuments';
// import { hasPermission } from 'utils/permissionUtils';
// import CIcon from '@coreui/icons-react';
// import { cilCloudUpload } from '@coreui/icons';

// function RTOPaper() {
//   const [activeTab, setActiveTab] = useState(0);
//   const [showKycModal, setShowKycModal] = useState(false);
//   const [kycData, setKycData] = useState(null);
//   const [selectedRtoId, setSelectedRtoId] = useState(null);

//   const {
//     data: pendingData,
//     setData: setPendingData,
//     filteredData: filteredPendings,
//     setFilteredData: setFilteredPendings,
//     handleFilter: handlePendingFilter
//   } = useTableFilter([]);

//   const {
//     data: approvedData,
//     setData: setApprovedData,
//     filteredData: filteredApproved,
//     setFilteredData: setFilteredApproved,
//     handleFilter: handleApprovedFilter
//   } = useTableFilter([]);

//   useEffect(() => {
//     fetchData();
//     fetchLocationData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       const response = await axiosInstance.get(`/rtoProcess/rtopaperspending`);
//       setPendingData(response.data.data);
//       setFilteredPendings(response.data.data);
//     } catch (error) {
//       console.log('Error fetching data', error);
//     }
//   };

//   const fetchLocationData = async () => {
//     try {
//       const response = await axiosInstance.get(`/rtoProcess/rtopaperapproved`);
//       setApprovedData(response.data.data);
//       setFilteredApproved(response.data.data);
//     } catch (error) {
//       console.log('Error fetching data', error);
//     }
//   };

//   const handleViewKYC = async (booking) => {
//     try {
//       const BookingId = booking.bookingId?.id || booking.id;
//       setSelectedRtoId(booking._id);

//       const response = await axiosInstance.get(`/kyc/${BookingId}/documents`);

//       const kycDataWithStatus = {
//         ...response.data.data,
//         status: booking.documentStatus?.kyc?.status || 'PENDING',
//         chassisNumber: booking.bookingId?.chassisNumber,
//         bookingNumber: booking.bookingId?.bookingNumber,
//         customerName: booking.bookingId?.customerName
//       };

//       setKycData(kycDataWithStatus);
//       setShowKycModal(true);
//     } catch (error) {
//       console.log('Error fetching KYC details', error);
//       showError(error);
//     }
//   };

//   const refreshData = () => {
//     fetchData();
//     fetchLocationData();
//   };

//   return (
//     <div>
//       <h4>RTO Paper Pending</h4>
//       <div className="container-table">
//         <CNav variant="tabs">
//           <CNavItem>
//             <CNavLink active={activeTab === 0} onClick={() => setActiveTab(0)}>
//               RTO PAPER PENDING
//             </CNavLink>
//           </CNavItem>
//           <CNavItem>
//             <CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)}>
//               COMPLETED
//             </CNavLink>
//           </CNavItem>
//         </CNav>

//         <CTabContent>
//           <CTabPane visible={activeTab === 0} className="p-3">
//             <h5>RTO PAPER PENDING REPORT</h5>
//             <div className="table-header">
//               <div className="search-icon-data">
//                 <input
//                   type="text"
//                   placeholder="Search.."
//                   onChange={(e) => handlePendingFilter(e.target.value, getDefaultSearchFields('rto'))}
//                 />
//                 <SearchOutlinedIcon />
//               </div>
//             </div>
//             <div className="table-responsive">
//               <div className="table-wrapper">
//                 <table className="responsive-table" style={{ overflow: 'auto' }}>
//                   <thead className="table-header-fixed">
//                     <tr>
//                       <th>Sr.no</th>
//                       <th>Booking ID</th>
//                       <th>Model Name</th>
//                       <th>Chassis Number</th>
//                       <th>Customer Name</th>
//                       <th>Contact Number1</th>
//                       <th>Upload KYC</th>
//                       {hasPermission('RTO_PROCESS', 'UPDATE') && <th>Action</th>}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {filteredPendings.length === 0 ? (
//                       <tr>
//                         <td colSpan="8" style={{ color: 'red' }}>
//                           No data available
//                         </td>
//                       </tr>
//                     ) : (
//                       filteredPendings.map((booking, index) => (
//                         <tr key={index}>
//                           <td>{index + 1}</td>
//                           <td>{booking.bookingId?.bookingNumber || ''}</td>
//                           <td>{booking.bookingId?.model?.model_name || ''}</td>
//                           <td>{booking.bookingId?.chassisNumber || ''}</td>
//                           <td>{booking.bookingId?.customerName || ''}</td>
//                           <td>{booking.bookingId?.customerMobile || ''}</td>

//                           <td>
//                             <CBadge color={booking.rtoPaperStatus === 'Not Submitted' ? 'danger' : 'secondary'} shape="rounded-pill">
//                               {booking.rtoPaperStatus || 'Pending'}
//                             </CBadge>
//                           </td>
//                           {hasPermission('RTO_PROCESS', 'UPDATE') && (
//                             <td>
//                               <button className="action-button" onClick={() => handleViewKYC(booking)}>
//                                 View
//                               </button>
//                             </td>
//                           )}
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </CTabPane>

//           <CTabPane visible={activeTab === 1} className="p-3">
//             <h5>RTO PAPER COMPLETED REPORT</h5>
//             <div className="table-header">
//               <div className="search-icon-data">
//                 <input
//                   type="text"
//                   placeholder="Search.."
//                   onChange={(e) => handleApprovedFilter(e.target.value, getDefaultSearchFields('rto'))}
//                 />
//                 <SearchOutlinedIcon />
//               </div>
//             </div>
//             <div className="table-responsive">
//               <div className="table-wrapper">
//                 <table className="responsive-table" style={{ overflow: 'auto' }}>
//                   <thead className="table-header-fixed">
//                     <tr>
//                       <th>Sr.no</th>
//                       <th>Booking ID</th>
//                       <th>Model Name</th>
//                       <th>Chassis Number</th>
//                       <th>Customer Name</th>
//                       <th>Contact Number1</th>
//                       <th>RTO Paper</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {filteredApproved.length === 0 ? (
//                       <tr>
//                         <td colSpan="8" style={{ color: 'red' }}>
//                           No data available
//                         </td>
//                       </tr>
//                     ) : (
//                       filteredApproved.map((item, index) => (
//                         <tr key={index}>
//                           <td>{index + 1}</td>
//                           <td>{item.bookingId?.bookingNumber || ''}</td>
//                           <td>{item.bookingId?.model?.model_name || ''}</td>
//                           <td>{item.bookingId?.chassisNumber || ''}</td>
//                           <td>{item.bookingId?.customerName || ''}</td>
//                           <td>{item.bookingId?.customerMobile || ''}</td>
//                           <td>
//                             <CBadge color={item.rtoPaperStatus === 'Submitted' ? 'success' : 'danger'} shape="rounded-pill">
//                               {item.rtoPaperStatus || 'Pending'}
//                             </CBadge>
//                           </td>
//                         </tr>
//                       ))
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </CTabPane>
//         </CTabContent>
//       </div>

//       <KYCDocuments
//         open={showKycModal}
//         onClose={() => setShowKycModal(false)}
//         kycData={kycData}
//         refreshData={refreshData}
//         rtoId={selectedRtoId}
//       />
//     </div>
//   );
// }

// export default RTOPaper;

import React, { useState, useEffect } from 'react';
import { CBadge, CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/react';
import { Link } from 'react-router-dom';
import CIcon from '@coreui/icons-react';
import { cilCloudUpload } from '@coreui/icons';
import { axiosInstance, getDefaultSearchFields, SearchOutlinedIcon, showError, useTableFilter } from 'utils/tableImports';
import '../../css/invoice.css';
import '../../css/table.css';
import KYCDocuments from './KYCDocuments';
import { hasPermission } from 'utils/permissionUtils';

function RTOPaper() {
  const [activeTab, setActiveTab] = useState(0);
  const [showKycModal, setShowKycModal] = useState(false);
  const [kycData, setKycData] = useState(null);
  const [selectedRtoId, setSelectedRtoId] = useState(null);

  const {
    data: pendingData,
    setData: setPendingData,
    filteredData: filteredPendings,
    setFilteredData: setFilteredPendings,
    handleFilter: handlePendingFilter
  } = useTableFilter([]);

  const {
    data: approvedData,
    setData: setApprovedData,
    filteredData: filteredApproved,
    setFilteredData: setFilteredApproved,
    handleFilter: handleApprovedFilter
  } = useTableFilter([]);

  useEffect(() => {
    fetchData();
    fetchLocationData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get(`/rtoProcess/rtopaperspending`);
      setPendingData(response.data.data);
      setFilteredPendings(response.data.data);
    } catch (error) {
      console.log('Error fetching data', error);
    }
  };

  const fetchLocationData = async () => {
    try {
      const response = await axiosInstance.get(`/rtoProcess/rtopaperapproved`);
      setApprovedData(response.data.data);
      setFilteredApproved(response.data.data);
    } catch (error) {
      console.log('Error fetching data', error);
    }
  };

  const handleViewKYC = async (rtoItem) => {
    try {
      const bookingId = rtoItem.bookingId?.id;
      setSelectedRtoId(rtoItem._id);

      if (!bookingId) {
        showError('Booking ID not found');
        return;
      }

      const response = await axiosInstance.get(`/kyc/${bookingId}/documents`);

      const kycDataWithStatus = {
        ...response.data.data,
        status: rtoItem.documentStatus?.kyc?.status || 'PENDING',
        chassisNumber: rtoItem.bookingId?.chassisNumber,
        bookingNumber: rtoItem.bookingId?.bookingNumber,
        customerName: rtoItem.bookingId?.customerName
      };

      setKycData(kycDataWithStatus);
      setShowKycModal(true);
    } catch (error) {
      console.log('Error fetching KYC details', error);
      showError(error);
    }
  };

  const refreshData = () => {
    fetchData();
    fetchLocationData();
  };

  return (
    <div>
      <h4>RTO Paper Pending</h4>
      <div className="container-table">
        <CNav variant="tabs">
          <CNavItem>
            <CNavLink active={activeTab === 0} onClick={() => setActiveTab(0)}>
              RTO PAPER PENDING
            </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)}>
              COMPLETED
            </CNavLink>
          </CNavItem>
        </CNav>

        <CTabContent>
          <CTabPane visible={activeTab === 0} className="p-3">
            <h5>RTO PAPER PENDING REPORT</h5>
            <div className="table-header">
              <div className="search-icon-data">
                <input
                  type="text"
                  placeholder="Search.."
                  onChange={(e) => handlePendingFilter(e.target.value, getDefaultSearchFields('rto'))}
                />
                <SearchOutlinedIcon />
              </div>
            </div>
            <div className="table-responsive">
              <div className="table-wrapper">
                <table className="responsive-table" style={{ overflow: 'auto' }}>
                  <thead className="table-header-fixed">
                    <tr>
                      <th>Sr.no</th>
                      <th>Booking ID</th>
                      <th>Model Name</th>
                      <th>Chassis Number</th>
                      <th>Customer Name</th>
                      <th>Contact Number1</th>
                      <th>RTO Paper</th>
                      <th>Upload KYC</th>
                      {hasPermission('RTO_PROCESS', 'UPDATE') && <th>Action</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPendings.length === 0 ? (
                      <tr>
                        <td colSpan="9" style={{ color: 'red' }}>
                          No data available
                        </td>
                      </tr>
                    ) : (
                      filteredPendings.map((rtoItem, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{rtoItem.bookingId?.bookingNumber || ''}</td>
                          <td>{rtoItem.bookingId?.model?.model_name || ''}</td>
                          <td>{rtoItem.bookingId?.chassisNumber || ''}</td>
                          <td>{rtoItem.bookingId?.customerName || ''}</td>
                          <td>{rtoItem.bookingId?.customerMobile || ''}</td>
                          <td>
                            <CBadge color={rtoItem.rtoPaperStatus === 'Not Submitted' ? 'danger' : 'secondary'} shape="rounded-pill">
                              {rtoItem.rtoPaperStatus || 'Pending'}
                            </CBadge>
                          </td>
                          <td>
                            {!rtoItem.kycStatus || rtoItem.kycStatus === 'NOT_UPLOADED' || rtoItem.kycStatus === 'REJECTED' ? (
                              <Link
                                to={`/upload-kyc/${rtoItem.bookingId?.id}`}
                                state={{
                                  bookingId: rtoItem.bookingId?.id,
                                  customerName: rtoItem.bookingId?.customerName,
                                  address: `${rtoItem.bookingId?.customerAddress || ''}`,
                                  chassisNumber: rtoItem.bookingId?.chassisNumber
                                }}
                              >
                                <button className="upload-kyc-btn icon-only">
                                  <CIcon icon={cilCloudUpload} />
                                </button>
                              </Link>
                            ) : (
                              <span className={`status-badge ${(rtoItem.kycStatus || '').toLowerCase()}`}>
                                {rtoItem.kycStatus || 'N/A'}
                              </span>
                            )}
                          </td>
                          {hasPermission('RTO_PROCESS', 'UPDATE') && (
                            <td>
                              <button className="action-button" onClick={() => handleViewKYC(rtoItem)}>
                                View
                              </button>
                            </td>
                          )}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </CTabPane>

          <CTabPane visible={activeTab === 1} className="p-3">
            <h5>RTO PAPER COMPLETED REPORT</h5>
            <div className="table-header">
              <div className="search-icon-data">
                <input
                  type="text"
                  placeholder="Search.."
                  onChange={(e) => handleApprovedFilter(e.target.value, getDefaultSearchFields('rto'))}
                />
                <SearchOutlinedIcon />
              </div>
            </div>
            <div className="table-responsive">
              <div className="table-wrapper">
                <table className="responsive-table" style={{ overflow: 'auto' }}>
                  <thead className="table-header-fixed">
                    <tr>
                      <th>Sr.no</th>
                      <th>Booking ID</th>
                      <th>Model Name</th>
                      <th>Chassis Number</th>
                      <th>Customer Name</th>
                      <th>Contact Number1</th>
                      <th>RTO Paper</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredApproved.length === 0 ? (
                      <tr>
                        <td colSpan="8" style={{ color: 'red' }}>
                          No data available
                        </td>
                      </tr>
                    ) : (
                      filteredApproved.map((rtoItem, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{rtoItem.bookingId?.bookingNumber || ''}</td>
                          <td>{rtoItem.bookingId?.model?.model_name || ''}</td>
                          <td>{rtoItem.bookingId?.chassisNumber || ''}</td>
                          <td>{rtoItem.bookingId?.customerName || ''}</td>
                          <td>{rtoItem.bookingId?.customerMobile || ''}</td>
                          <td>
                            <CBadge color={rtoItem.rtoPaperStatus === 'Submitted' ? 'success' : 'danger'} shape="rounded-pill">
                              {rtoItem.rtoPaperStatus || 'Pending'}
                            </CBadge>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </CTabPane>
        </CTabContent>
      </div>

      <KYCDocuments
        open={showKycModal}
        onClose={() => setShowKycModal(false)}
        kycData={kycData}
        refreshData={refreshData}
        rtoId={selectedRtoId}
      />
    </div>
  );
}

export default RTOPaper;
