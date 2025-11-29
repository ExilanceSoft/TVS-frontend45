import '../../css/table.css';
import {
  React,
  useState,
  useEffect,
  SearchOutlinedIcon,
  getDefaultSearchFields,
  useTableFilter,
  usePagination,
  showError,
  showSuccess,
  axiosInstance
} from 'utils/tableImports';

const UploadDealForm = () => {
  const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);
  const { currentRecords, PaginationOptions } = usePagination(filteredData);
  const [uploading, setUploading] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get(`/bookings`);
      const branchBookings = response.data.data.bookings.filter((booking) => booking.bookingType === 'BRANCH');
      setData(branchBookings);
      setFilteredData(branchBookings);
    } catch (error) {
      console.log('Error fetching data', error);
      showError('Failed to fetch pending bookings');
    }
  };

  const handleFileUpload = async (bookingId, fileType, event) => {
    const file = event.target.files[0];
    if (!file) return;

    const validFileTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (!validFileTypes.includes(file.type)) {
      showError('Please upload a PDF, JPEG, or PNG file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showError('File size should be less than 5MB');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setUploading((prev) => ({ ...prev, [`${bookingId}-${fileType}`]: true }));

    try {
      const endpoint = fileType === 'dealForm' ? `/bookings/${bookingId}/deal-form` : `/bookings/${bookingId}/delivery-challan`;

      const response = await axiosInstance.post(endpoint, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      showSuccess(`${fileType === 'dealForm' ? 'Deal form' : 'Delivery challan'} uploaded successfully!`);

      // Refresh data to reflect changes
      fetchData();
    } catch (error) {
      console.error(`Error uploading ${fileType}:`, error);
      showError(`Failed to upload ${fileType === 'dealForm' ? 'deal form' : 'delivery challan'}`);
    } finally {
      // Reset uploading state
      setUploading((prev) => ({ ...prev, [`${bookingId}-${fileType}`]: false }));

      // Reset the file input
      event.target.value = '';
    }
  };

  // Function to handle viewing the uploaded document
  const handleViewDocument = (documentPath) => {
    if (documentPath) {
      // Construct the full URL to the document
      const fullUrl = `${axiosInstance.defaults.baseURL}${documentPath}`;
      window.open(fullUrl, '_blank');
    }
  };

  return (
    <div>
      <h4>Upload Deal Form & Delivery Challan</h4>
      <div className="table-container">
        <div className="table-header">
          <div className="search-icon-data">
            <input type="text" placeholder="Search.." onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('booking'))} />
            <SearchOutlinedIcon />
          </div>
        </div>
        <div className="table-responsive">
          <div className="table-wrapper">
            <table className="responsive-table" style={{ overflow: 'auto' }}>
              <thead className="table-header-fixed">
                <tr>
                  <th>Sr.no</th>
                  <th>Booking Number</th>
                  <th>Customer Name</th>
                  <th>Model Name</th>
                  <th>Chassis Number</th>
                  <th>Deal Form</th>
                  <th>Delivery Challan</th>
                </tr>
              </thead>
              <tbody>
                {currentRecords.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ color: 'red' }}>
                      No pending bookings available
                    </td>
                  </tr>
                ) : (
                  currentRecords.map((booking, index) => (
                    <tr key={booking._id || index}>
                      <td>{index + 1}</td>
                      <td>{booking.bookingNumber}</td>
                      <td>{booking.customerDetails?.name}</td>
                      <td>{booking.model?.model_name}</td>
                      <td>{booking.chassisNumber}</td>
                      <td>
                        {booking.documentStatus?.dealForm?.status === 'COMPLETED' && booking.dealForm ? (
                          <button className="view-button" onClick={() => handleViewDocument(booking.dealForm.path)}>
                            View
                          </button>
                        ) : (
                          <div className="file-upload-container">
                            <input
                              type="file"
                              id={`deal-form-${booking._id}`}
                              style={{ display: 'none' }}
                              onChange={(e) => handleFileUpload(booking._id, 'dealForm', e)}
                              accept=".pdf,.jpg,.jpeg,.png"
                            />
                            <label htmlFor={`deal-form-${booking._id}`} className="upload-button">
                              {uploading[`${booking._id}-dealForm`] ? 'Uploading...' : 'Upload'}
                            </label>
                          </div>
                        )}
                      </td>
                      <td>
                        {booking.documentStatus?.deliveryChallan?.status === 'COMPLETED' && booking.deliveryChallan ? (
                          <button className="view-button" onClick={() => handleViewDocument(booking.deliveryChallan.path)}>
                            View
                          </button>
                        ) : (
                          <div className="file-upload-container">
                            <input
                              type="file"
                              id={`delivery-challan-${booking._id}`}
                              style={{ display: 'none' }}
                              onChange={(e) => handleFileUpload(booking._id, 'deliveryChallan', e)}
                              accept=".pdf,.jpg,.jpeg,.png"
                            />
                            <label htmlFor={`delivery-challan-${booking._id}`} className="upload-button">
                              {uploading[`${booking._id}-deliveryChallan`] ? 'Uploading...' : 'Upload'}
                            </label>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        <PaginationOptions />
      </div>
    </div>
  );
};

export default UploadDealForm;
