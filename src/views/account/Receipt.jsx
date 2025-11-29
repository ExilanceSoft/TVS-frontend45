import React, { useState, useEffect } from 'react';
import '../../css/invoice.css';
import { CBadge, CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/react';
import { axiosInstance, getDefaultSearchFields, SearchOutlinedIcon, showError, showSuccess } from 'utils/tableImports';
import '../../css/table.css';
import ReceiptModal from './ReceiptModal';
import { confirmVerify } from 'utils/sweetAlerts';
import { hasPermission } from 'utils/permissionUtils';

function Receipt() {
  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [bookingsData, setBookingsData] = useState([]);
  const [pendingPaymentsData, setPendingPaymentsData] = useState([]);
  const [verifiedPaymentsData, setVerifiedPaymentsData] = useState([]);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    fetchData();
    fetchPendingPayments();
    fetchVerifiedPayments();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get(`/bookings`);
      const branchBookings = response.data.data.bookings.filter((booking) => booking.bookingType === 'BRANCH');
      setBookingsData(branchBookings);
    } catch (error) {
      console.log('Error fetching data', error);
    }
  };

  const fetchPendingPayments = async () => {
    try {
      const response = await axiosInstance.get(`/ledger/pending`);
      setPendingPaymentsData(response.data.data.ledgerEntries);
    } catch (error) {
      console.log('Error fetching pending payments', error);
    }
  };

  const fetchVerifiedPayments = async () => {
    try {
      const response = await axiosInstance.get(`/payment/verified/bank/ledger`);
      setVerifiedPaymentsData(response.data.data.ledgerEntries);
    } catch (error) {
      console.log('Error fetching verified payments', error);
    }
  };
  const filterData = (data, searchTerm) => {
    if (!searchTerm) return data;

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

  const filteredBookings = filterData(bookingsData, searchValue);
  const completePayments = filterData(
    bookingsData.filter((booking) => parseFloat(booking.balanceAmount || 0) === 0),
    searchValue
  );
  const pendingPayments = filterData(
    bookingsData.filter((booking) => parseFloat(booking.balanceAmount || 0) !== 0),
    searchValue
  );
  const filteredPendingLedgerEntries = filterData(pendingPaymentsData, searchValue);
  const filteredVerifiedLedgerEntries = filterData(verifiedPaymentsData, searchValue);

  const handleAddClick = (booking) => {
    setSelectedBooking(booking);
    setShowModal(true);
  };

  const handleVerifyPayment = async (entry) => {
    try {
      const result = await confirmVerify({
        title: 'Confirm Payment Verification',
        text: `Are you sure you want to verify the payment of ₹${entry.amount} for booking ${entry.bookingDetails.bookingNumber}?`,
        confirmButtonText: 'Yes, verify it!'
      });

      if (result.isConfirmed) {
        await axiosInstance.patch(`/ledger/approve/${entry._id}`, {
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
  return (
    <div className="container-table">
      <div className="table-header" style={{ marginBottom: '15px' }}>
        <div className="search-icon-data">
          <input
            type="text"
            placeholder="Search ..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            style={{ width: '300px' }}
          />
          <SearchOutlinedIcon />
        </div>
      </div>

      <CNav variant="tabs">
        <CNavItem>
          <CNavLink active={activeTab === 0} onClick={() => setActiveTab(0)}>
            Customer
          </CNavLink>
        </CNavItem>
        {hasPermission('LEDGER', 'VERIFY') && (
          <CNavItem>
            <CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)}>
              Payment Verification
            </CNavLink>
          </CNavItem>
        )}
        <CNavItem>
          <CNavLink active={activeTab === 2} onClick={() => setActiveTab(2)}>
            Complete Payment
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink active={activeTab === 3} onClick={() => setActiveTab(3)}>
            Pending List
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink active={activeTab === 4} onClick={() => setActiveTab(4)}>
            Verified List
          </CNavLink>
        </CNavItem>
      </CNav>

      <CTabContent>
        <CTabPane visible={activeTab === 0} className="p-3">
          <h5>Customer</h5>
          <div className="table-responsive">
            <div className="table-wrapper">
              <table className="responsive-table" style={{ overflow: 'auto' }}>
                <thead className="table-header-fixed">
                  <tr>
                    <th>Sr.no</th>
                    <th>Booking ID</th>
                    <th>Model Name</th>
                    <th>Booking Date</th>
                    <th>Customer Name</th>
                    <th>Mobile Number</th>
                    <th>Chassis Number</th>
                    <th>Total</th>
                    <th>Received</th>
                    <th>Balance</th>
                    {hasPermission('LEDGER', 'CREATE') && <th>Action</th>}
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan="10" style={{ color: 'red' }}>
                        {searchValue ? 'No matching bookings found' : 'No booking available'}
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map((booking, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{booking.bookingNumber}</td>
                        <td>{booking.model.model_name}</td>
                        <td>{booking.createdAt ? new Date(booking.createdAt).toLocaleDateString('en-GB') : ' '}</td>
                        <td>{booking.customerDetails.name}</td>
                        <td>{booking.customerDetails.mobile1}</td>
                        <td>{booking.chassisNumber}</td>
                        <td>{booking.discountedAmount || '0'}</td>
                        <td>{booking.receivedAmount || '0'}</td>
                        <td>{booking.balanceAmount || '0'}</td>
                        {hasPermission('LEDGER', 'CREATE') && (
                          <td>
                            <button className="action-button" onClick={() => handleAddClick(booking)}>
                              Add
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
          <h5>Pending Payment Verification</h5>
          <div className="table-responsive">
            <div className="table-wrapper">
              <table className="responsive-table" style={{ overflow: 'auto' }}>
                <thead className="table-header-fixed">
                  <tr>
                    <th>Sr.no</th>
                    <th>Booking ID</th>
                    <th>Payment Mode</th>
                    <th>Amount</th>
                    <th>Transaction Reference</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPendingLedgerEntries.length === 0 ? (
                    <tr>
                      <td colSpan="9" style={{ color: 'red' }}>
                        {searchValue ? 'No matching pending payments found' : 'No pending payments available'}
                      </td>
                    </tr>
                  ) : (
                    filteredPendingLedgerEntries.map((entry, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{entry.bookingDetails?.bookingNumber || ''}</td>
                        <td>{entry.paymentMode || ''}</td>
                        <td>{entry.amount || ''}</td>
                        <td>{entry.transactionReference || ''}</td>
                        <td>{entry.updatedAt ? new Date(entry.updatedAt).toLocaleDateString('en-GB') : ' '}</td>
                        <td>
                          <CBadge color={entry.approvalStatus === 'Pending' ? 'danger' : 'success'} shape="rounded-pill">
                            {entry.approvalStatus === 'Pending' ? 'PENDING' : 'INSTALLED'}
                          </CBadge>
                        </td>
                        <td>
                          <button
                            className="action-button verify-btn"
                            onClick={() => handleVerifyPayment(entry)}
                            disabled={entry.approvalStatus !== 'Pending'}
                          >
                            Verify
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </CTabPane>

        <CTabPane visible={activeTab === 2} className="p-3">
          <h5>Complete Payment</h5>
          <div className="table-responsive">
            <div className="table-wrapper">
              <table className="responsive-table" style={{ overflow: 'auto' }}>
                <thead className="table-header-fixed">
                  <tr>
                    <th>Sr.no</th>
                    <th>Booking ID</th>
                    <th>Model Name</th>
                    <th>Booking Date</th>
                    <th>Customer Name</th>
                    <th>Mobile Number</th>
                    <th>Chassis Number</th>
                    <th>Total</th>
                    <th>Received</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {completePayments.length === 0 ? (
                    <tr>
                      <td colSpan="9" style={{ color: 'red' }}>
                        {searchValue ? 'No matching complete payments found' : 'No complete payments available'}
                      </td>
                    </tr>
                  ) : (
                    completePayments.map((booking, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{booking.bookingNumber || ''}</td>
                        <td>{booking.model.model_name}</td>
                        <td>{booking.createdAt ? new Date(booking.createdAt).toLocaleDateString('en-GB') : ' '}</td>
                        <td>{booking.customerDetails.name}</td>
                        <td>{booking.customerDetails.mobile1}</td>
                        <td>{booking.chassisNumber || ''}</td>
                        <td>{booking.discountedAmount || '0'}</td>
                        <td>{booking.receivedAmount || '0'}</td>
                        <td style={{ color: 'green' }}>{booking.balanceAmount || '0'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </CTabPane>

        <CTabPane visible={activeTab === 3} className="p-3">
          <h5>Pending List</h5>
          <div className="table-responsive">
            <div className="table-wrapper">
              <table className="responsive-table" style={{ overflow: 'auto' }}>
                <thead className="table-header-fixed">
                  <tr>
                    <th>Sr.no</th>
                    <th>Booking ID</th>
                    <th>Model Name</th>
                    <th>Booking Date</th>
                    <th>Customer Name</th>
                    <th>Mobile Number</th>
                    <th>Chassis Number</th>
                    <th>Total</th>
                    <th>Received</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingPayments.length === 0 ? (
                    <tr>
                      <td colSpan="9" style={{ color: 'red' }}>
                        {searchValue ? 'No matching pending payments found' : 'No pending payments available'}
                      </td>
                    </tr>
                  ) : (
                    pendingPayments.map((booking, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{booking.bookingNumber || ''}</td>
                        <td>{booking.model.model_name}</td>
                        <td>{booking.createdAt ? new Date(booking.createdAt).toLocaleDateString('en-GB') : ' '}</td>
                        <td>{booking.customerDetails.name}</td>
                        <td>{booking.customerDetails.mobile1}</td>
                        <td>{booking.chassisNumber || ''}</td>
                        <td>{booking.discountedAmount || '0'}</td>
                        <td>{booking.receivedAmount || '0'}</td>
                        <td style={{ color: 'red' }}>{booking.balanceAmount || '0'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </CTabPane>

        <CTabPane visible={activeTab === 4} className="p-3">
          <h5>Verified Payment Report</h5>
          <div className="table-responsive">
            <div className="table-wrapper">
              <table className="responsive-table" style={{ overflow: 'auto' }}>
                <thead className="table-header-fixed">
                  <tr>
                    <th>Sr.no</th>
                    <th>Booking ID</th>
                    <th>Customer Name</th>
                    <th>Payment Mode</th>
                    <th>Amount</th>
                    <th>Transaction Reference</th>
                    <th>Date</th>
                    <th>Verified By</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVerifiedLedgerEntries.length === 0 ? (
                    <tr>
                      <td colSpan="8" style={{ color: 'red' }}>
                        {searchValue ? 'No matching verified payments found' : 'No verified payments available'}
                      </td>
                    </tr>
                  ) : (
                    filteredVerifiedLedgerEntries.map((entry, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{entry.booking || ''}</td>
                        <td>{entry.bookingDetails?.customerDetails?.name || ''}</td>
                        <td>{entry.paymentMode}</td>
                        <td>{entry.amount}</td>
                        <td>{entry.transactionReference}</td>
                        <td>{entry.updatedAt ? new Date(entry.updatedAt).toLocaleDateString('en-GB') : ' '}</td>
                        <td>{entry.receivedByDetails?.name || ''}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </CTabPane>
      </CTabContent>

      <ReceiptModal show={showModal} onClose={() => setShowModal(false)} bookingData={selectedBooking} />
    </div>
  );
}

export default Receipt;
