// import React, { useState, useEffect } from 'react';
// import '../../css/invoice.css';
// import { CBadge, CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/react';
// import { axiosInstance, getDefaultSearchFields, SearchOutlinedIcon, showError, showSuccess, useTableFilter } from 'utils/tableImports';
// import '../../css/table.css';
// import { confirmVerify } from 'utils/sweetAlerts';
// import { hasPermission } from 'utils/permissionUtils';

// function PaymentVerification() {
//   const [activeTab, setActiveTab] = useState(0);
//   const [pendingPaymentsData, setPendingPaymentsData] = useState([]);
//   const [verifiedPaymentsData, setVerifiedPaymentsData] = useState([]);
//   const [searchValue, setSearchValue] = useState('');

//   useEffect(() => {
//     fetchPendingPayments();
//     fetchVerifiedPayments();
//   }, []);

//   const fetchPendingPayments = async () => {
//     try {
//       const response = await axiosInstance.get(`/broker-ledger/pending-on-account-payments`);
//       setPendingPaymentsData(response.data.data.pendingOnAccountPayments || []);
//     } catch (error) {
//       console.log('Error fetching pending payments', error);
//       setPendingPaymentsData([]);
//     }
//   };

//   const fetchVerifiedPayments = async () => {
//     try {
//       const response = await axiosInstance.get(`/subdealersonaccount/on-account/receipts/approved`);
//       setVerifiedPaymentsData(response.data.data.approvedPayments || []);
//     } catch (error) {
//       console.log('Error fetching verified payments', error);
//       setVerifiedPaymentsData([]);
//     }
//   };

//   const filterData = (data, searchTerm) => {
//     if (!searchTerm || !data) return data || [];

//     const searchFields = getDefaultSearchFields('receipts');
//     const term = searchTerm.toLowerCase();

//     return data.filter((row) =>
//       searchFields.some((field) => {
//         const value = field.split('.').reduce((obj, key) => {
//           if (!obj) return '';
//           if (key.match(/^\d+$/)) return obj[parseInt(key)];
//           return obj[key];
//         }, row);

//         if (value === undefined || value === null) return false;

//         if (typeof value === 'boolean') {
//           return (value ? 'yes' : 'no').includes(term);
//         }
//         if (field === 'createdAt' && value instanceof Date) {
//           return value.toLocaleDateString('en-GB').includes(term);
//         }
//         if (typeof value === 'number') {
//           return String(value).includes(term);
//         }
//         return String(value).toLowerCase().includes(term);
//       })
//     );
//   };

//   const filteredPendingLedgerEntries = filterData(pendingPaymentsData, searchValue);
//   const filteredVerifiedLedgerEntries = filterData(verifiedPaymentsData, searchValue);

//   const handleVerifyPayment = async (entry) => {
//     try {
//       const result = await confirmVerify({
//         title: 'Confirm Payment Verification',
//         text: `Are you sure you want to verify the payment of ₹${entry.amount || 0}?`,
//         confirmButtonText: 'Yes, verify it!'
//       });
//       if (result.isConfirmed) {
//         // Update this endpoint as needed for your API
//         await axiosInstance.patch(`/broker-ledger/verify-payment/${entry._id}`, {
//           remark: ''
//         });
//         await showSuccess('Payment verified successfully!');
//         fetchPendingPayments();
//         fetchVerifiedPayments();
//       }
//     } catch (error) {
//       console.error('Error verifying payment:', error);
//       showError(error, 'Failed to verify payment');
//     }
//   };

//   return (
//     <div className="container-table">
//       <CNav variant="tabs">
//         <CNavItem>
//           <CNavLink active={activeTab === 0} onClick={() => setActiveTab(0)}>
//             Payment Verification
//           </CNavLink>
//         </CNavItem>

//         <CNavItem>
//           <CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)}>
//             Verified List
//           </CNavLink>
//         </CNavItem>
//       </CNav>

//       <CTabContent>
//         <CTabPane visible={activeTab === 0} className="p-3">
//           <h5>Pending Payment Verification</h5>
//           <div className="table-responsive">
//             <div className="table-wrapper">
//               <table className="responsive-table" style={{ overflow: 'auto' }}>
//                 <thead className="table-header-fixed">
//                   <tr>
//                     <th>Sr.no</th>
//                     <th>Broker Name</th>
//                     <th>Mobile</th>
//                     <th>Email</th>
//                     <th>Branch</th>
//                     <th>Reference Number</th>
//                     <th>Payment Mode</th>
//                     <th>Amount</th>
//                     <th>Date</th>
//                     <th>Status</th>
//                     <th>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredPendingLedgerEntries.length === 0 ? (
//                     <tr>
//                       <td colSpan="11" style={{ color: 'red' }}>
//                         {searchValue ? 'No matching pending payments found' : 'No pending payments available'}
//                       </td>
//                     </tr>
//                   ) : (
//                     filteredPendingLedgerEntries.map((entry, index) => (
//                       <tr key={index}>
//                         <td>{index + 1}</td>
//                         <td>{entry.broker?.name || 'N/A'}</td>
//                         <td>{entry.broker?.mobile || 'N/A'}</td>
//                         <td>{entry.broker?.email || 'N/A'}</td>
//                         <td>{entry.branch?.name || 'N/A'}</td>
//                         <td>{entry.referenceNumber || 'N/A'}</td>
//                         <td>{entry.modeOfPayment || 'N/A'}</td>
//                         <td>{entry.amount || '0'}</td>
//                         <td>{entry.date ? new Date(entry.date).toLocaleDateString('en-GB') : 'N/A'}</td>
//                         <td>
//                           <CBadge color="danger" shape="rounded-pill">
//                             PENDING
//                           </CBadge>
//                         </td>
//                         <td>
//                           <button className="action-button verify-btn" onClick={() => handleVerifyPayment(entry)}>
//                             Verify
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </CTabPane>
//         <CTabPane visible={activeTab === 1} className="p-3">
//           <h5>Verified Payment Report</h5>
//           <div className="table-responsive">
//             <div className="table-wrapper">
//               <table className="responsive-table" style={{ overflow: 'auto' }}>
//                 <thead className="table-header-fixed">
//                   <tr>
//                     <th>Sr.no</th>
//                     <th>Broker Name</th>
//                     <th>REF Number</th>
//                     <th>Bank</th>
//                     <th>Amount</th>
//                     <th>Date</th>
//                     <th>Verified By</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {filteredVerifiedLedgerEntries.length === 0 ? (
//                     <tr>
//                       <td colSpan="7" style={{ color: 'red' }}>
//                         {searchValue ? 'No matching verified payments found' : 'No verified payments available'}
//                       </td>
//                     </tr>
//                   ) : (
//                     filteredVerifiedLedgerEntries.map((entry, index) => (
//                       <tr key={index}>
//                         <td>{index + 1}</td>
//                         <td>{entry.subdealer?.name || 'N/A'}</td>
//                         <td>{entry.refNumber || 'N/A'}</td>
//                         <td>{entry.bank?.name || 'N/A'}</td>
//                         <td>{entry.amount || '0'}</td>
//                         <td>{entry.updatedAt ? new Date(entry.updatedAt).toLocaleDateString('en-GB') : 'N/A'}</td>
//                         <td>{entry.approvedBy?.name || 'N/A'}</td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </CTabPane>
//       </CTabContent>
//     </div>
//   );
// }

// export default PaymentVerification;

import React, { useState, useEffect } from 'react';
import '../../css/invoice.css';
import { CBadge, CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/react';
import { axiosInstance, getDefaultSearchFields, showError, showSuccess } from 'utils/tableImports';
import '../../css/table.css';
import { confirmVerify } from 'utils/sweetAlerts';

function PaymentVerification() {
  const [activeTab, setActiveTab] = useState(0);
  const [pendingPaymentsData, setPendingPaymentsData] = useState([]);
  const [verifiedPaymentsData, setVerifiedPaymentsData] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [pagination, setPagination] = useState({
    current: 1,
    total: 1,
    count: 0,
    totalRecords: 0
  });

  useEffect(() => {
    fetchPendingPayments();
    fetchVerifiedPayments();
  }, []);

  const fetchPendingPayments = async (page = 1) => {
    try {
      const response = await axiosInstance.get(`/broker-ledger/pending-on-account-payments?page=${page}`);
      setPendingPaymentsData(response.data.data.pendingOnAccountPayments || []);
      setPagination(
        response.data.data.pagination || {
          current: 1,
          total: 1,
          count: 0,
          totalRecords: 0
        }
      );
    } catch (error) {
      console.log('Error fetching pending payments', error);
      setPendingPaymentsData([]);
    }
  };

  const fetchVerifiedPayments = async () => {
    try {
      const response = await axiosInstance.get(`/subdealersonaccount/on-account/receipts/approved`);
      setVerifiedPaymentsData(response.data.data.approvedPayments || []);
    } catch (error) {
      console.log('Error fetching verified payments', error);
      setVerifiedPaymentsData([]);
    }
  };

  const filterData = (data, searchTerm) => {
    if (!searchTerm || !data) return data || [];

    const searchFields = getDefaultSearchFields('receipts');
    const term = searchTerm.toLowerCase();

    return data.filter((row) =>
      searchFields.some((field) => {
        const value = field.split('.').reduce((obj, key) => {
          if (!obj) return '';
          if (key.match(/^\d+$/)) return obj[parseInt(key)];
          return obj[key];
        }, row);

        if (value === undefined || value === null) return false;

        if (typeof value === 'boolean') {
          return (value ? 'yes' : 'no').includes(term);
        }
        if (field === 'createdAt' && value instanceof Date) {
          return value.toLocaleDateString('en-GB').includes(term);
        }
        if (typeof value === 'number') {
          return String(value).includes(term);
        }
        return String(value).toLowerCase().includes(term);
      })
    );
  };

  const filteredPendingLedgerEntries = filterData(pendingPaymentsData, searchValue);
  const filteredVerifiedLedgerEntries = filterData(verifiedPaymentsData, searchValue);

  const handleVerifyPayment = async (entry) => {
    try {
      const result = await confirmVerify({
        title: 'Confirm Payment Verification',
        text: `Are you sure you want to verify the payment of ₹${entry.amount || 0}?`,
        confirmButtonText: 'Yes, verify it!'
      });

      if (result.isConfirmed) {
        await axiosInstance.patch(`/broker-ledger/approve-on-account/${entry.broker._id}/${entry.branch._id}/${entry._id}`, {
          remark: ''
        });
        await showSuccess('Payment verified successfully!');
        fetchPendingPayments();
        fetchVerifiedPayments();
      }
    } catch (error) {
      console.error('Error verifying payment:', error);
      showError(error, 'Failed to verify payment');
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.total) {
      fetchPendingPayments(newPage);
    }
  };

  return (
    <div className="container-table">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Payment Verification</h4>
        {/* <div className="search-box" style={{ width: '300px' }}>
          <div className="input-group">
            <span className="input-group-text">
              <SearchOutlinedIcon />
            </span>
            <CFormInput type="text" placeholder="Search payments..." value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
          </div>
        </div> */}
      </div>

      <CNav variant="tabs">
        <CNavItem>
          <CNavLink active={activeTab === 0} onClick={() => setActiveTab(0)}>
            Pending Verification{' '}
            <CBadge color="danger" shape="rounded-pill">
              {pagination.totalRecords}
            </CBadge>
          </CNavLink>
        </CNavItem>

        <CNavItem>
          <CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)}>
            Verified Payments
          </CNavLink>
        </CNavItem>
      </CNav>

      <CTabContent>
        <CTabPane visible={activeTab === 0} className="p-3">
          <h5>Pending Payment Verification</h5>
          <div className="table-responsive">
            <div className="table-wrapper">
              <table className="responsive-table" style={{ overflow: 'auto' }}>
                <thead className="table-header-fixed">
                  <tr>
                    <th>Sr.no</th>
                    <th>Broker Name</th>
                    <th>Mobile</th>
                    <th>Email</th>
                    <th>Branch</th>
                    <th>Reference Number</th>
                    <th>Payment Mode</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPendingLedgerEntries.length === 0 ? (
                    <tr>
                      <td colSpan="11" style={{ color: 'red', textAlign: 'center', padding: '20px' }}>
                        {searchValue ? 'No matching pending payments found' : 'No pending payments available'}
                      </td>
                    </tr>
                  ) : (
                    filteredPendingLedgerEntries.map((entry, index) => (
                      <tr key={index}>
                        <td>{(pagination.current - 1) * 10 + index + 1}</td>
                        <td>{entry.broker?.name || 'N/A'}</td>
                        <td>{entry.broker?.mobile || 'N/A'}</td>
                        <td>{entry.broker?.email || 'N/A'}</td>
                        <td>{entry.branch?.name || 'N/A'}</td>
                        <td>{entry.referenceNumber || 'N/A'}</td>
                        <td>
                          {entry.modeOfPayment || 'N/A'}
                          {entry.subPaymentMode ? ` (${entry.subPaymentMode.payment_mode})` : ''}
                        </td>
                        <td>₹{entry.amount ? entry.amount.toLocaleString('en-IN') : '0'}</td>
                        <td>{entry.date ? new Date(entry.date).toLocaleDateString('en-GB') : 'N/A'}</td>
                        <td>
                          <CBadge color="danger" shape="rounded-pill">
                            PENDING
                          </CBadge>
                        </td>
                        <td>
                          <button className="btn btn-success btn-sm" onClick={() => handleVerifyPayment(entry)} title="Verify Payment">
                            Verify
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {pagination.total > 1 && (
              <div className="d-flex justify-content-between align-items-center mt-3">
                <div>
                  Showing {(pagination.current - 1) * 10 + 1} to {(pagination.current - 1) * 10 + filteredPendingLedgerEntries.length} of{' '}
                  {pagination.totalRecords} entries
                </div>
                <div>
                  <button
                    className="btn btn-outline-primary btn-sm me-2"
                    onClick={() => handlePageChange(pagination.current - 1)}
                    disabled={pagination.current === 1}
                  >
                    Previous
                  </button>
                  <span>
                    Page {pagination.current} of {pagination.total}
                  </span>
                  <button
                    className="btn btn-outline-primary btn-sm ms-2"
                    onClick={() => handlePageChange(pagination.current + 1)}
                    disabled={pagination.current === pagination.total}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </CTabPane>

        <CTabPane visible={activeTab === 1} className="p-3">
          <h5>Verified Payment Report</h5>
          <div className="table-responsive">
            <div className="table-wrapper">
              <table className="responsive-table" style={{ overflow: 'auto' }}>
                <thead className="table-header-fixed">
                  <tr>
                    <th>Sr.no</th>
                    <th>Broker Name</th>
                    <th>REF Number</th>
                    <th>Bank</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Verified By</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVerifiedLedgerEntries.length === 0 ? (
                    <tr>
                      <td colSpan="7" style={{ color: 'red', textAlign: 'center', padding: '20px' }}>
                        {searchValue ? 'No matching verified payments found' : 'No verified payments available'}
                      </td>
                    </tr>
                  ) : (
                    filteredVerifiedLedgerEntries.map((entry, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{entry.subdealer?.name || 'N/A'}</td>
                        <td>{entry.refNumber || 'N/A'}</td>
                        <td>{entry.bank?.name || 'N/A'}</td>
                        <td>₹{entry.amount ? entry.amount.toLocaleString('en-IN') : '0'}</td>
                        <td>{entry.updatedAt ? new Date(entry.updatedAt).toLocaleDateString('en-GB') : 'N/A'}</td>
                        <td>{entry.approvedBy?.name || 'N/A'}</td>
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
  );
}

export default PaymentVerification;
