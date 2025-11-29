import '../../css/table.css';
import '../../css/invoice.css';
import {
  React,
  useState,
  useEffect,
  Link,
  Menu,
  MenuItem,
  SearchOutlinedIcon,
  getDefaultSearchFields,
  useTableFilter,
  usePagination,
  showError,
  axiosInstance,
  showSuccess,
  FaCheckCircle,
  FaTimesCircle,
  confirmDelete
} from 'utils/tableImports';
import CIcon from '@coreui/icons-react';
import { cilCloudUpload, cilPrint } from '@coreui/icons';
import config from 'config';
import ViewBooking from './BookingDetails';
import KYCView from './KYCView';
import FinanceView from './FinanceView';
import ChassisNumberModal from './ChassisModel';
import { CNav, CNavItem, CNavLink, CTabContent, CTabPane } from '@coreui/react';
import PrintModal from './PrintFinance';
import PendingUpdateDetailsModal from './ViewPendingUpdates';
import { hasPermission } from 'utils/permissionUtils';

const BookingList = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedUpdate, setSelectedUpdate] = useState(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [shouldAutoSelectHPA, setShouldAutoSelectHPA] = useState(false);
  const [allData, setAllData] = useState([]);
  const {
    data: pendingData,
    setData: setPendingData,
    filteredData: filteredPending,
    setFilteredData: setFilteredPending,
    handleFilter: handlePendingFilter
  } = useTableFilter([]);
  const {
    data: approvedData,
    setData: setApprovedData,
    filteredData: filteredApproved,
    setFilteredData: setFilteredApproved,
    handleFilter: handleApprovedFilter
  } = useTableFilter([]);
  const {
    data: allocatedData,
    setData: setAllocatedData,
    filteredData: filteredAllocated,
    setFilteredData: setFilteredAllocated,
    handleFilter: handleAllocatedFilter
  } = useTableFilter([]);

  const { currentRecords: pendingRecords, PaginationOptions: PendingPagination } = usePagination(filteredPending);
  const { currentRecords: approvedRecords, PaginationOptions: ApprovedPagination } = usePagination(filteredApproved);
  const { currentRecords: allocatedRecords, PaginationOptions: AllocatedPagination } = usePagination(filteredAllocated);

  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [kycModalVisible, setKycModalVisible] = useState(false);
  const [kycBookingId, setKycBookingId] = useState(null);
  const [kycData, setKycData] = useState(null);
  const [financeModalVisible, setFinanceModalVisible] = useState(false);
  const [financeBookingId, setFinanceBookingId] = useState(null);
  const [financeData, setFinanceData] = useState(null);
  const [showChassisModal, setShowChassisModal] = useState(false);
  const [selectedBookingForChassis, setSelectedBookingForChassis] = useState(null);
  const [chassisLoading, setChassisLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState();
  const [isUpdateChassis, setIsUpdateChassis] = useState(false);
  const [printModalVisible, setPrintModalVisible] = useState(false);
  const [selectedBookingForPrint, setSelectedBookingForPrint] = useState(null);
  const [loadingId, setLoadingId] = useState(null);
  const userRole = localStorage.getItem('userRole');
  const hasEditPermission = hasPermission('BOOKING', 'UPDATE');
  const hasViewPermission = hasPermission('BOOKING', 'READ');
  const hasDeletePermission = hasPermission('BOOKING', 'DELETE');
  const hasChassisAllocation = hasPermission('BOOKING', 'CHASSIS_ALLOCATION');
  const hasActionPermission = hasPermission('BOOKING', 'BOOKING_ACTIONS');
  const hasFinancePermission = hasPermission('FINANCE_LETTER', 'READ', 'CREATE', 'VERIFY', 'DOWNLOAD');
  const hasKYCPermission = hasPermission('KYC', 'READ', 'CREATE', 'VERIFY', 'DOWNLOAD');
  const showActionColumn =
    hasEditPermission ||
    hasDeletePermission ||
    hasActionPermission ||
    hasFinancePermission ||
    hasKYCPermission ||
    hasViewPermission ||
    hasChassisAllocation;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get(`/bookings`);
      const branchBookings = response.data.data.bookings.filter((booking) => booking.bookingType === 'BRANCH');

      setAllData(branchBookings);

      const pendingBookings = branchBookings.filter(
        (booking) => booking.status === 'PENDING_APPROVAL' || booking.status === 'PENDING_APPROVAL (Discount_Exceeded)'
      );
      setPendingData(pendingBookings);
      setFilteredPending(pendingBookings);

      const approvedBookings = branchBookings.filter((booking) => booking.status === 'APPROVED');
      setApprovedData(approvedBookings);
      setFilteredApproved(approvedBookings);

      const allocatedBookings = branchBookings.filter((booking) => booking.status === 'ALLOCATED');
      setAllocatedData(allocatedBookings);
      setFilteredAllocated(allocatedBookings);
    } catch (error) {
      console.log('Error fetching data', error);
    }
  };
  const handleClick = (event, id) => {
    setAnchorEl(event.currentTarget);
    setMenuId(id);
  };
  const handleClose = () => {
    setAnchorEl(null);
    setMenuId(null);
  };
  const handleViewBooking = async (id) => {
    try {
      const response = await axiosInstance.get(`/bookings/${id}`);
      setSelectedBooking(response.data.data);
      setViewModalVisible(true);
      handleClose();
    } catch (error) {
      console.log('Error fetching booking details', error);
      showError('Failed to fetch booking details');
    }
  };
  const handlePrint = (bookingId) => {
    setSelectedBookingForPrint(bookingId);
    setPrintModalVisible(true);
    handleClose();
  };

  const handleViewKYC = async (bookingId) => {
    try {
      console.log('Fetching KYC for booking ID:', bookingId);
      setKycBookingId(bookingId);
      const booking = allData.find((b) => b._id === bookingId);
      if (!booking) {
        showError('Booking not found');
        return;
      }
      const response = await axiosInstance.get(`/kyc/${bookingId}/documents`);
      console.log('KYC Response:', response.data);

      const kycDataWithStatus = {
        ...response.data.data,
        status: booking.documentStatus?.kyc?.status || 'PENDING',
        customerName: booking.customerDetails.name,
        address: `${booking.customerDetails.address}, ${booking.customerDetails.taluka}, ${booking.customerDetails.district}, ${booking.customerDetails.pincode}`
      };

      setKycData(kycDataWithStatus);
      setKycModalVisible(true);
      handleClose();
    } catch (error) {
      console.log('Error fetching KYC details', error);
      showError('Failed to fetch KYC details');
    }
  };

  const handleViewFinanceLetter = async (bookingId) => {
    try {
      setActionLoadingId(bookingId);
      setFinanceBookingId(bookingId);

      const booking = allData.find((b) => b._id === bookingId);
      if (!booking) {
        showError('Booking not found');
        return;
      }

      const financeDataWithStatus = {
        status: booking.documentStatus?.financeLetter?.status || 'PENDING',
        customerName: booking.customerDetails.name,
        bookingId: booking._id
      };

      setFinanceData(financeDataWithStatus);
      setFinanceModalVisible(true);
      handleClose();
    } catch (error) {
      console.log('Error viewing finance letter', error);
      showError(error.response?.data?.message || 'Failed to view finance letter');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleUpdateChassis = (bookingId) => {
    setSelectedBookingForChassis(bookingId);
    setIsUpdateChassis(true);
    setShowChassisModal(true);
    handleClose();
  };

  const handleAllocateChassis = async (bookingId) => {
    setSelectedBookingForChassis(bookingId);
    setShowChassisModal(true);
    handleClose();
  };

  const handleSaveChassisNumber = async (payload) => {
    try {
      setChassisLoading(true);

      let url = `/bookings/${selectedBookingForChassis}/allocate`;

      if (isUpdateChassis && payload.reason) {
        url += `?reason=${encodeURIComponent(payload.reason)}`;
      }

      const formData = new FormData();
      formData.append('chassisNumber', payload.chassisNumber);
      formData.append('is_deviation', payload.is_deviation);
      if (payload.claimDetails) {
        formData.append('hasClaim', 'true');
        formData.append('priceClaim', payload.claimDetails.price);
        formData.append('description', payload.claimDetails.description);

        payload.claimDetails.documents.forEach((file, index) => {
          formData.append(`documents`, file);
        });
      } else {
        formData.append('hasClaim', 'false');
      }

      await axiosInstance.put(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      showSuccess(`Chassis number ${isUpdateChassis ? 'updated' : 'allocated'} successfully!`);
      fetchData();
      setShowChassisModal(false);
      setIsUpdateChassis(false);
    } catch (error) {
      console.error(`Error ${isUpdateChassis ? 'updating' : 'allocating'} chassis number:`, error);
      showError(error.response?.data?.message || `Failed to ${isUpdateChassis ? 'update' : 'allocate'} chassis number`);
    } finally {
      setChassisLoading(false);
    }
  };

  const handleViewAltrationRequest = (booking) => {
    setSelectedUpdate(booking);
    setDetailsModalOpen(true);
    handleClose();
  };

  const handleApproveUpdate = async (id, payload) => {
    try {
      setLoadingId(id);
      await axiosInstance.post(`/bookings/${id}/approve-update`, payload);
      showSuccess('Update approved successfully');
      fetchData();
      setDetailsModalOpen(false);
    } catch (error) {
      console.log(error);
      showError(error.response?.data?.message || 'Failed to approve update');
    } finally {
      setLoadingId(null);
    }
  };

  const handleRejectUpdate = async (id, payload) => {
    try {
      setLoadingId(id);
      await axiosInstance.post(`/bookings/${id}/reject-update`, payload);
      showSuccess('Update rejected successfully');
      fetchData();
      setDetailsModalOpen(false);
    } catch (error) {
      console.log(error);
      showError(error.response?.data?.message || 'Failed to reject update');
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (id) => {
    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/bookings/${id}`);
        setAllData(allData.filter((booking) => booking._id !== id));
        setPendingData(pendingData.filter((booking) => booking._id !== id));
        setFilteredPending(filteredPending.filter((booking) => booking._id !== id));
        setApprovedData(approvedData.filter((booking) => booking._id !== id));
        setFilteredApproved(filteredApproved.filter((booking) => booking._id !== id));
        setAllocatedData(allocatedData.filter((booking) => booking._id !== id));
        setFilteredAllocated(filteredAllocated.filter((booking) => booking._id !== id));

        showSuccess('Booking deleted successfully');
      } catch (error) {
        console.log(error);
        showError(error.response?.data?.message || 'Failed to delete booking');
      }
    }
  };

  const renderBookingTable = (records, tabIndex) => {
    return (
      <div className="table-responsive">
        <div className="table-wrapper">
          <table className="responsive-table" style={{ overflow: 'auto' }}>
            <thead className="table-header-fixed">
              <tr>
                <th>Sr.no</th>
                <th>Booking ID</th>
                <th>Model Name</th>
                <th>Type</th>
                <th>Color</th>
                <th>Fullname</th>
                <th>Contact1</th>
                <th>Booking Date</th>
                {tabIndex != 2 && <th>Finance Letter</th>}
                {tabIndex != 2 && <th>Upload Finance</th>}
                <th>Upload KYC</th>
                <th>Status</th>
                {tabIndex === 0 && <th>Altration Request</th>}
                {tabIndex === 2 && <th>Chassis Number</th>}
                {tabIndex === 2 && <th>Is Claim</th>}
                <th>Print</th>
                {showActionColumn && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan={tabIndex === 2 ? 14 : 13} style={{ color: 'red' }}>
                    No booking available
                  </td>
                </tr>
              ) : (
                records.map((booking, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{booking.bookingNumber || ''}</td>
                    <td>{booking.model.model_name || booking.model.name || ''}</td>
                    <td>{booking.model.type}</td>
                    <td>{booking.color?.name || ''}</td>
                    <td>{booking.customerDetails.name || ''}</td>
                    <td>{booking.customerDetails.mobile1 || ''}</td>
                    <td>{booking.createdAt ? new Date(booking.createdAt).toLocaleDateString('en-GB') : 'N/A'}</td>
                    {tabIndex != 2 && (
                      <td>
                        {booking.payment.type === 'FINANCE' && (
                          <button className="view-button" onClick={() => handlePrint(booking.id)}>
                            Print
                          </button>
                        )}
                      </td>
                    )}
                    {tabIndex != 2 && (
                      <td>
                        {booking.payment.type === 'FINANCE' && (
                          <>
                            {booking.documentStatus.financeLetter.status === 'NOT_UPLOADED' ||
                            booking.documentStatus.financeLetter.status === 'REJECTED' ? (
                              <Link
                                to={`/upload-finance/${booking.id}`}
                                state={{
                                  bookingId: booking.id,
                                  customerName: booking.customerDetails.name,
                                  address: `${booking.customerDetails.address}, ${booking.customerDetails.taluka}, ${booking.customerDetails.district}, ${booking.customerDetails.pincode}`
                                }}
                              >
                                <button className="upload-kyc-btn icon-only">
                                  <CIcon icon={cilCloudUpload} />
                                </button>
                              </Link>
                            ) : null}
                            {booking.documentStatus.financeLetter.status !== 'NOT_UPLOADED' && (
                              <span className={`status-badge ${booking.documentStatus.financeLetter.status.toLowerCase()}`}>
                                {booking.documentStatus.financeLetter.status}
                              </span>
                            )}
                          </>
                        )}
                      </td>
                    )}
                    <td>
                      {booking.documentStatus.kyc.status === 'NOT_UPLOADED' ? (
                        <Link
                          to={`/upload-kyc/${booking.id}`}
                          state={{
                            bookingId: booking.id,
                            customerName: booking.customerDetails.name,
                            address: `${booking.customerDetails.address}, ${booking.customerDetails.taluka}, ${booking.customerDetails.district}, ${booking.customerDetails.pincode}`
                          }}
                        >
                          <button className="upload-kyc-btn icon-only">
                            <CIcon icon={cilCloudUpload} />
                          </button>
                        </Link>
                      ) : (
                        <div className="d-flex align-items-center">
                          <span className={`status-badge ${booking.documentStatus.kyc.status.toLowerCase()}`}>
                            {booking.documentStatus.kyc.status}
                          </span>
                          {booking.documentStatus.kyc.status === 'REJECTED' && (
                            <Link
                              to={`/upload-kyc/${booking.id}`}
                              state={{
                                bookingId: booking.id,
                                customerName: booking.customerDetails.name,
                                address: `${booking.customerDetails.address}, ${booking.customerDetails.taluka}, ${booking.customerDetails.district}, ${booking.customerDetails.pincode}`
                              }}
                              className="ms-2"
                            >
                              <button className="upload-kyc-btn icon-only">
                                <CIcon icon={cilCloudUpload} />
                              </button>
                            </Link>
                          )}
                        </div>
                      )}
                    </td>
                    <td>
                      <span className={`status-badge ${booking.status.toLowerCase()}`}>{booking.status}</span>
                    </td>
                    {tabIndex === 0 && (
                      <td>
                        <span className={`status-badge ${booking.updateRequestStatus.toLowerCase()}`}>
                          {booking.updateRequestStatus === 'NONE' ? '' : booking.updateRequestStatus || ''}
                        </span>
                      </td>
                    )}
                    {tabIndex === 2 && <td>{booking.chassisNumber}</td>}
                    {tabIndex === 2 && (
                      <td>
                        <span className={`status-text ${booking.status}`}>
                          {booking.claimDetails?.hasClaim ? (
                            <FaCheckCircle className="status-icon active-icon" />
                          ) : (
                            <FaTimesCircle className="status-icon inactive-icon" />
                          )}
                        </span>
                      </td>
                    )}

                    {/* <td>
                      {booking.formPath && (
                        <a href={`${config.baseURL}${booking.formPath}`} target="_blank" rel="noopener noreferrer">
                          <button className="upload-kyc-btn icon-only">
                            <CIcon icon={cilPrint} />
                          </button>
                        </a>
                      )}
                    </td> */}

                    <td>
                      {booking.formPath && (
                        <>
                          {userRole === 'SALES_EXECUTIVE' && booking.status === 'PENDING_APPROVAL (Discount_Exceeded)' ? (
                            <span className="awaiting-approval-text">Awaiting for Approval</span>
                          ) : (
                            <a href={`${config.baseURL}${booking.formPath}`} target="_blank" rel="noopener noreferrer">
                              <button className="upload-kyc-btn icon-only">
                                <CIcon icon={cilPrint} />
                              </button>
                            </a>
                          )}
                        </>
                      )}
                    </td>
                    {showActionColumn && (
                      <td>
                        <button className="action-button" onClick={(event) => handleClick(event, booking.id)}>
                          Action
                        </button>

                        <Menu id={`action-menu-${booking.id}`} anchorEl={anchorEl} open={menuId === booking.id} onClose={handleClose}>
                          {/* {hasViewPermission ||
                            (hasActionPermission && ( */}
                          <>
                            <MenuItem onClick={() => handleViewBooking(booking.id)}>View Booking</MenuItem>
                            {tabIndex === 0 && booking.updateRequestStatus == 'PENDING' && (
                              <MenuItem onClick={() => handleViewAltrationRequest(booking)}>View Altration Req</MenuItem>
                            )}
                          </>
                          {/* ))} */}

                          {hasEditPermission && (
                            <>
                              {tabIndex != 2 && (
                                <Link className="Link" to={`/booking-form/${booking.id}`}>
                                  <MenuItem>Edit</MenuItem>
                                </Link>
                              )}
                            </>
                          )}

                          {hasDeletePermission && (
                            <>{tabIndex === 0 && <MenuItem onClick={() => handleDelete(booking.id)}>Delete</MenuItem>}</>
                          )}
                          <>
                            {booking.payment.type === 'FINANCE' && booking.documentStatus?.financeLetter?.status !== 'NOT_UPLOADED' && (
                              <MenuItem onClick={() => handleViewFinanceLetter(booking._id)}>View Finance Letter</MenuItem>
                            )}
                          </>

                          {hasKYCPermission && (
                            <>
                              {booking.documentStatus?.kyc?.status !== 'NOT_UPLOADED' && (
                                <MenuItem onClick={() => handleViewKYC(booking.id)}>View KYC</MenuItem>
                              )}
                            </>
                          )}

                          {hasChassisAllocation && (
                            <>
                              {tabIndex === 1 &&
                                booking.status === 'APPROVED' &&
                                (booking.payment?.type === 'CASH' ||
                                  (booking.payment?.type === 'FINANCE' && booking.documentStatus?.financeLetter?.status == 'APPROVED')) && (
                                  <MenuItem onClick={() => handleAllocateChassis(booking.id)}>Allocate Chassis</MenuItem>
                                )}
                              {tabIndex === 2 && booking.status === 'ALLOCATED' && booking.chassisNumberChangeAllowed && (
                                <MenuItem onClick={() => handleUpdateChassis(booking.id)}>Update Chassis</MenuItem>
                              )}
                            </>
                          )}
                        </Menu>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="table-container">
      <div className="table-header">
        <div className="search-icon-data">
          <input
            type="text"
            placeholder="Search.."
            onChange={(e) => {
              if (activeTab === 0) handlePendingFilter(e.target.value, getDefaultSearchFields('booking'));
              else if (activeTab === 1) handleApprovedFilter(e.target.value, getDefaultSearchFields('booking'));
              else handleAllocatedFilter(e.target.value, getDefaultSearchFields('booking'));
            }}
          />
          <SearchOutlinedIcon />
        </div>
        {hasPermission('BOOKING', 'CREATE') && (
          <Link to="/booking-form">
            <button className="new-user-btn">+ New Booking</button>
          </Link>
        )}
      </div>

      {/* Tabs Navigation */}
      <CNav variant="tabs">
        <CNavItem>
          <CNavLink active={activeTab === 0} onClick={() => setActiveTab(0)}>
            Pending Approvals
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink active={activeTab === 1} onClick={() => setActiveTab(1)}>
            Approved
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink active={activeTab === 2} onClick={() => setActiveTab(2)}>
            Allocated
          </CNavLink>
        </CNavItem>
      </CNav>

      {/* Tabs Content */}
      <CTabContent>
        {/* Pending Approvals Tab */}
        <CTabPane visible={activeTab === 0} className="p-3">
          {renderBookingTable(pendingRecords, 0)}
          <PendingPagination />
        </CTabPane>

        {/* Approved Tab */}
        <CTabPane visible={activeTab === 1} className="p-3">
          {renderBookingTable(approvedRecords, 1)}
          <ApprovedPagination />
        </CTabPane>

        {/* Allocated Tab */}
        <CTabPane visible={activeTab === 2} className="p-3">
          {renderBookingTable(allocatedRecords, 2)}
          <AllocatedPagination />
        </CTabPane>
      </CTabContent>

      <ViewBooking open={viewModalVisible} onClose={() => setViewModalVisible(false)} booking={selectedBooking} refreshData={fetchData} />
      <KYCView
        open={kycModalVisible}
        onClose={() => {
          setKycModalVisible(false);
          setKycBookingId(null);
        }}
        kycData={kycData}
        refreshData={fetchData}
        bookingId={kycBookingId}
      />
      <FinanceView
        open={financeModalVisible}
        onClose={() => {
          setFinanceModalVisible(false);
          setFinanceBookingId(null);
        }}
        financeData={financeData}
        refreshData={fetchData}
        bookingId={financeBookingId}
      />
      <ChassisNumberModal
        show={showChassisModal}
        onClose={() => {
          setShowChassisModal(false);
          setIsUpdateChassis(false);
        }}
        onSave={handleSaveChassisNumber}
        isLoading={chassisLoading}
        booking={allData.find((b) => b._id === selectedBookingForChassis)}
        isUpdate={isUpdateChassis}
      />
      <PrintModal
        show={printModalVisible}
        onClose={() => {
          setPrintModalVisible(false);
          setSelectedBookingForPrint(null);
        }}
        bookingId={selectedBookingForPrint}
      />
      <PendingUpdateDetailsModal
        open={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        updateData={selectedUpdate}
        onApprove={(payload) => handleApproveUpdate(selectedUpdate._id, payload)}
        onReject={(payload) => handleRejectUpdate(selectedUpdate._id, payload)}
      />
    </div>
  );
};

export default BookingList;
