import React, { useState, useEffect } from 'react';
import '../../../css/invoice.css';
import { CBadge, CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/react';
import { axiosInstance, getDefaultSearchFields, SearchOutlinedIcon, showError, showSuccess, useTableFilter } from 'utils/tableImports';
import '../../../css/table.css';
import { confirmVerify } from 'utils/sweetAlerts';
import { hasPermission } from 'utils/permissionUtils';

function PaymentVerification() {
  const [activeTab, setActiveTab] = useState(0);
  const [pendingPaymentsData, setPendingPaymentsData] = useState([]);
  const [verifiedPaymentsData, setVerifiedPaymentsData] = useState([]);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    fetchPendingPayments();
    fetchVerifiedPayments();
  }, []);

  const fetchPendingPayments = async () => {
    try {
      const response = await axiosInstance.get(`/subdealersonaccount/payments/pending`);
      setPendingPaymentsData(response.data.data.pendingPayments || []);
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
        await axiosInstance.patch(`/subdealersonaccount/payments/${entry._id}/approve`, {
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
      <CNav variant="tabs">
        <CNavItem>
          <CNavLink active={activeTab === 0} onClick={() => setActiveTab(0)}>
            Payment Verification
          </CNavLink>
        </CNavItem>

        <CNavItem>
          <CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)}>
            Verified List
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
                    <th>Subdealer Name</th>
                    <th>Location</th>
                    <th>REF Number</th>
                    <th>Bank</th>
                    <th>Amount</th>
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
                        <td>{entry.subdealer?.name || 'N/A'}</td>
                        <td>{entry.subdealer?.location || 'N/A'}</td>
                        <td>{entry.refNumber || 'N/A'}</td>
                        <td>{entry.bank?.name || 'N/A'}</td>
                        <td>{entry.amount || '0'}</td>
                        <td>{entry.updatedAt ? new Date(entry.updatedAt).toLocaleDateString('en-GB') : 'N/A'}</td>
                        <td>
                          <CBadge color={entry.approvalStatus === 'Pending' ? 'danger' : 'success'} shape="rounded-pill">
                            {entry.approvalStatus === 'Pending' ? 'PENDING' : 'COMPLETE'}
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
        <CTabPane visible={activeTab === 1} className="p-3">
          <h5>Verified Payment Report</h5>
          <div className="table-responsive">
            <div className="table-wrapper">
              <table className="responsive-table" style={{ overflow: 'auto' }}>
                <thead className="table-header-fixed">
                  <tr>
                    <th>Sr.no</th>
                    <th>Subdealer Name</th>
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
                      <td colSpan="7" style={{ color: 'red' }}>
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
                        <td>{entry.amount || '0'}</td>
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
