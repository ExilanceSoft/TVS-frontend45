// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, MenuItem } from '@mui/material';
// import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { faCopy, faFileExcel, faFilePdf, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
// import '../../css/table.css';
// import Swal from 'sweetalert2';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { getDefaultSearchFields, useTableFilter } from 'utils/tableFilters';
// import { usePagination } from 'utils/pagination.jsx';
// import axiosInstance from 'axiosInstance';
// import { confirmDelete, showError, showSuccess } from 'utils/sweetAlerts';
// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import Box from '@mui/material/Box';
// import Modal from '@mui/material/Modal';
// import { cilPrint } from '@coreui/icons';
// import CIcon from '@coreui/icons-react';

// const CustomersList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [branches, setBranches] = useState([]);
//   const [selectedBranchId, setSelectedBranchId] = useState('');

//   const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);

//   const { currentRecords, PaginationOptions } = usePagination(Array.isArray(filteredData) ? filteredData : []);
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [openDateModal, setOpenDateModal] = useState(false);

//   useEffect(() => {
//     fetchBranches();
//     fetchData();
//   }, []);

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data);
//     } catch (error) {
//       console.log('Error fetching branches', error);
//     }
//   };

//   const fetchData = async () => {
//     try {
//       const response = await axiosInstance.get(`/quotations`);
//       setData(response.data.data.quotations);
//       setFilteredData(response.data.data.quotations);
//     } catch (error) {
//       console.log('Error fetching data', error);
//     }
//   };

//   const handleClick = (event, id) => {
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleOpenDateModal = () => {
//     setOpenDateModal(true);
//   };

//   const handleCloseDateModal = () => {
//     setOpenDateModal(false);
//     setStartDate(null);
//     setEndDate(null);
//   };

//   const handleExcelExport = async (dateRange = false) => {
//     try {
//       let url = '/quotations/export/excel';
//       let params = {};

//       if (dateRange && startDate && endDate && selectedBranchId) {
//         params = {
//           branchId: selectedBranchId,
//           startDate: startDate.toISOString().split('T')[0],
//           endDate: endDate.toISOString().split('T')[0]
//         };
//       }

//       const response = await axiosInstance.get(url, {
//         responseType: 'blob',
//         params: params
//       });

//       const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
//       const link = document.createElement('a');
//       link.href = blobUrl;

//       let fileName = `customers_${params.startDate}_to_${params.endDate}_branch_${selectedBranchId}.xlsx`;

//       link.setAttribute('download', fileName);
//       document.body.appendChild(link);
//       link.click();
//       link.parentNode.removeChild(link);
//       window.URL.revokeObjectURL(blobUrl);

//       Swal.fire({
//         toast: true,
//         position: 'top-end',
//         icon: 'success',
//         title: 'Excel exported successfully!',
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true
//       });

//       if (dateRange) {
//         handleCloseDateModal();
//       }
//     } catch (error) {
//       try {
//         if (error.response && error.response.data instanceof Blob && error.response.data.type === 'application/json') {
//           const errorText = await error.response.data.text();
//           const errorData = JSON.parse(errorText);
//           showError(errorData.message || 'Failed to export Excel');
//         } else {
//           showError(error.message || 'Failed to export Excel');
//         }
//       } catch (parseError) {
//         console.error('Error parsing error response:', parseError);
//         showError('Unexpected error occurred');
//       }
//     }
//   };

//   const handleDelete = async (id) => {
//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/customers/${id}`);
//         setData(data.filter((customer) => customer.id !== id));
//         fetchData();
//         showSuccess();
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   const modalStyle = {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     transform: 'translate(-50%, -50%)',
//     width: 400,
//     bgcolor: 'background.paper',
//     boxShadow: 24,
//     p: 4,
//     borderRadius: '8px'
//   };

//   return (
//     <div>
//       <h4>Customers Quotation</h4>
//       <div className="table-container">
//         <div className="table-header">
//           <div className="search-icon-data">
//             <input type="text" placeholder="Search.." onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('customers'))} />
//             <SearchOutlinedIcon />
//           </div>
//           <div className="buttons">
//             <button className="btn2" title="Excel" onClick={handleOpenDateModal}>
//               <FontAwesomeIcon icon={faFileExcel} />
//             </button>
//           </div>

//           <Link to="/customers/add-customer">
//             <button className="new-user-btn">+ New</button>
//           </Link>
//         </div>

//         <div className="table-responsive">
//           <div className="table-wrapper">
//             <table className="responsive-table" style={{ overflow: 'auto' }}>
//               <thead className="table-header-fixed">
//                 <tr>
//                   <th>Sr.no</th>
//                   <th>Name</th>
//                   <th>Address</th>
//                   <th>Taluka</th>
//                   <th>District</th>
//                   <th>Mobile Number</th>
//                   <th>Quotation</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {currentRecords.length === 0 ? (
//                   <tr>
//                     <td colSpan="8">No quotation available</td>
//                   </tr>
//                 ) : (
//                   currentRecords.map((customer, index) => (
//                     <tr key={index}>
//                       <td>{index + 1}</td>
//                       <td>{customer.customer.name}</td>
//                       <td>{customer.customer.address}</td>
//                       <td>{customer.customer.taluka}</td>
//                       <td>{customer.customer.district}</td>
//                       <td>{customer.customer.mobile1}</td>
//                       <td>
//                         <button className="upload-kyc-btn icon-only">
//                           <CIcon icon={cilPrint} />
//                         </button>
//                       </td>
//                       <td>
//                         <button className="action-button" onClick={(event) => handleClick(event, customer.id)}>
//                           Action
//                         </button>
//                         <Menu id={`action-menu-${customer.id}`} anchorEl={anchorEl} open={menuId === customer.id} onClose={handleClose}>
//                           <MenuItem onClick={() => handleDelete(customer.id)}>Delete</MenuItem>
//                         </Menu>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//         <PaginationOptions />
//       </div>

//       <Modal
//         open={openDateModal}
//         onClose={handleCloseDateModal}
//         aria-labelledby="date-range-modal-title"
//         aria-describedby="date-range-modal-description"
//         fullWidth
//       >
//         <Box sx={modalStyle}>
//           <h3 id="date-range-modal-title" style={{ marginBottom: '20px', fontSize: '22px' }}>
//             <FontAwesomeIcon icon={faCalendarAlt} style={{ marginRight: '10px' }} />
//             Select Date Range
//           </h3>

//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <div
//               style={{
//                 display: 'flex',
//                 gap: '16px',
//                 marginBottom: '20px',
//                 alignItems: 'center'
//               }}
//             >
//               <DatePicker
//                 label="Start Date"
//                 value={startDate}
//                 onChange={(newValue) => setStartDate(newValue)}
//                 renderInput={(params) => <TextField {...params} size="small" />}
//               />
//               <DatePicker
//                 label="End Date"
//                 value={endDate}
//                 onChange={(newValue) => setEndDate(newValue)}
//                 renderInput={(params) => <TextField {...params} size="small" />}
//                 minDate={startDate}
//               />
//             </div>
//           </LocalizationProvider>
//           <TextField
//             select
//             value={selectedBranchId}
//             onChange={(e) => setSelectedBranchId(e.target.value)}
//             fullWidth
//             size="small"
//             sx={{ mb: 2 }}
//             SelectProps={{ native: true }}
//           >
//             <option value="">-- Select Branch --</option>
//             {branches.map((branch) => (
//               <option key={branch._id} value={branch._id}>
//                 {branch.name}
//               </option>
//             ))}
//           </TextField>

//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               gap: '10px'
//             }}
//           >
//             <Button
//               variant="outlined"
//               onClick={handleCloseDateModal}
//               sx={{
//                 height: '36px',
//                 minWidth: '100px',
//                 fontSize: '0.8rem',
//                 textTransform: 'none'
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               variant="contained"
//               onClick={() => handleExcelExport(true)}
//               disabled={!startDate || !endDate || !selectedBranchId}
//               color="primary"
//               sx={{
//                 height: '36px',
//                 minWidth: '140px',
//                 fontSize: '0.8rem',
//                 textTransform: 'none'
//               }}
//             >
//               Export
//             </Button>
//           </div>
//         </Box>
//       </Modal>
//     </div>
//   );
// };

// export default CustomersList;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, MenuItem } from '@mui/material';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { faCopy, faFileExcel, faFilePdf, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
import '../../css/table.css';
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getDefaultSearchFields, useTableFilter } from 'utils/tableFilters';
import { usePagination } from 'utils/pagination.jsx';
import axiosInstance from 'axiosInstance';
import { confirmDelete, showError, showSuccess } from 'utils/sweetAlerts';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import { cilPrint } from '@coreui/icons';
import CIcon from '@coreui/icons-react';

const CustomersList = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [branches, setBranches] = useState([]);
  const [selectedBranchId, setSelectedBranchId] = useState('');

  const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);

  const { currentRecords, PaginationOptions } = usePagination(Array.isArray(filteredData) ? filteredData : []);

  // Date range state
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [openDateModal, setOpenDateModal] = useState(false);

  useEffect(() => {
    fetchBranches();
    fetchData();
  }, []);

  const fetchBranches = async () => {
    try {
      const response = await axiosInstance.get('/branches');
      setBranches(response.data.data);
    } catch (error) {
      console.log('Error fetching branches', error);
    }
  };

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get(`/quotations`);
      setData(response.data.data.quotations);
      setFilteredData(response.data.data.quotations);
    } catch (error) {
      console.log('Error fetching data', error);
    }
  };

  // Function to handle PDF download
  const handleDownloadPdf = async (quotation) => {
    try {
      // Show loading indicator
      Swal.fire({
        title: 'Preparing PDF',
        text: 'Please wait...',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      // Get the PDF URL from the quotation object
      const pdfUrl = quotation.pdfUrl;

      // Create a complete URL to your PDF file
      // You might need to adjust this based on your server setup
      const fullPdfUrl = `${axiosInstance.defaults.baseURL}/${pdfUrl}`;

      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = fullPdfUrl;
      link.setAttribute('download', `quotation_${quotation.quotation_number}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Close the loading indicator
      Swal.close();

      // Show success message
      showSuccess('Quotation downloaded successfully!');
    } catch (error) {
      console.error('Error downloading PDF:', error);
      Swal.close();
      showError('Failed to download quotation. Please try again.');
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

  const handleOpenDateModal = () => {
    setOpenDateModal(true);
  };

  const handleCloseDateModal = () => {
    setOpenDateModal(false);
    setStartDate(null);
    setEndDate(null);
  };

  const handleExcelExport = async (dateRange = false) => {
    try {
      let url = '/quotations/export';
      let params = {};

      if (dateRange && startDate && endDate && selectedBranchId) {
        params = {
          branchId: selectedBranchId,
          startDate: startDate.toISOString().split('T')[0],
          endDate: endDate.toISOString().split('T')[0]
        };
      }

      const response = await axiosInstance.get(url, {
        responseType: 'blob',
        params: params
      });

      const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = blobUrl;

      let fileName = `customers_${params.startDate}_to_${params.endDate}_branch_${selectedBranchId}.xlsx`;

      link.setAttribute('download', fileName);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);

      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Excel exported successfully!',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true
      });

      if (dateRange) {
        handleCloseDateModal();
      }
    } catch (error) {
      try {
        if (error.response && error.response.data instanceof Blob && error.response.data.type === 'application/json') {
          const errorText = await error.response.data.text();
          const errorData = JSON.parse(errorText);
          showError(errorData.message || 'Failed to export Excel');
        } else {
          showError(error.message || 'Failed to export Excel');
        }
      } catch (parseError) {
        console.error('Error parsing error response:', parseError);
        showError('Unexpected error occurred');
      }
    }
  };

  const handleDelete = async (id) => {
    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/customers/${id}`);
        setData(data.filter((customer) => customer.id !== id));
        fetchData();
        showSuccess();
      } catch (error) {
        console.log(error);
        showError(error);
      }
    }
  };

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
    borderRadius: '8px'
  };

  return (
    <div>
      <h4>Customers Quotation</h4>
      <div className="table-container">
        <div className="table-header">
          <div className="search-icon-data">
            <input type="text" placeholder="Search.." onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('customers'))} />
            <SearchOutlinedIcon />
          </div>
          <div className="buttons">
            <button className="btn2" title="Excel" onClick={handleOpenDateModal}>
              <FontAwesomeIcon icon={faFileExcel} />
            </button>
          </div>

          <Link to="/customers/add-customer">
            <button className="new-user-btn">+ New</button>
          </Link>
        </div>

        <div className="table-responsive">
          <div className="table-wrapper">
            <table className="responsive-table" style={{ overflow: 'auto' }}>
              <thead className="table-header-fixed">
                <tr>
                  <th>Sr.no</th>
                  <th>Name</th>
                  <th>Address</th>
                  <th>Taluka</th>
                  <th>District</th>
                  <th>Mobile Number</th>
                  <th>Quotation</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentRecords.length === 0 ? (
                  <tr>
                    <td colSpan="8">No quotation available</td>
                  </tr>
                ) : (
                  currentRecords.map((customer, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{customer.customer.name}</td>
                      <td>{customer.customer.address}</td>
                      <td>{customer.customer.taluka}</td>
                      <td>{customer.customer.district}</td>
                      <td>{customer.customer.mobile1}</td>
                      <td>
                        <button
                          className="upload-kyc-btn icon-only"
                          onClick={() => handleDownloadPdf(customer)}
                          title="Download Quotation PDF"
                        >
                          <CIcon icon={cilPrint} />
                        </button>
                      </td>
                      <td>
                        <button className="action-button" onClick={(event) => handleClick(event, customer.id)}>
                          Action
                        </button>
                        <Menu id={`action-menu-${customer.id}`} anchorEl={anchorEl} open={menuId === customer.id} onClose={handleClose}>
                          <MenuItem onClick={() => handleDelete(customer.id)}>Delete</MenuItem>
                        </Menu>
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

      <Modal
        open={openDateModal}
        onClose={handleCloseDateModal}
        aria-labelledby="date-range-modal-title"
        aria-describedby="date-range-modal-description"
        fullWidth
      >
        <Box sx={modalStyle}>
          <h3 id="date-range-modal-title" style={{ marginBottom: '20px', fontSize: '22px' }}>
            <FontAwesomeIcon icon={faCalendarAlt} style={{ marginRight: '10px' }} />
            Select Date Range
          </h3>

          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <div
              style={{
                display: 'flex',
                gap: '16px',
                marginBottom: '20px',
                alignItems: 'center'
              }}
            >
              <DatePicker
                label="Start Date"
                value={startDate}
                onChange={(newValue) => setStartDate(newValue)}
                renderInput={(params) => <TextField {...params} size="small" />}
              />
              <DatePicker
                label="End Date"
                value={endDate}
                onChange={(newValue) => setEndDate(newValue)}
                renderInput={(params) => <TextField {...params} size="small" />}
                minDate={startDate}
              />
            </div>
          </LocalizationProvider>
          <TextField
            select
            value={selectedBranchId}
            onChange={(e) => setSelectedBranchId(e.target.value)}
            fullWidth
            size="small"
            sx={{ mb: 2 }}
            SelectProps={{ native: true }}
          >
            <option value="">-- Select Branch --</option>
            {branches.map((branch) => (
              <option key={branch._id} value={branch._id}>
                {branch.name}
              </option>
            ))}
          </TextField>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '10px'
            }}
          >
            <Button
              variant="outlined"
              onClick={handleCloseDateModal}
              sx={{
                height: '36px',
                minWidth: '100px',
                fontSize: '0.8rem',
                textTransform: 'none'
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => handleExcelExport(true)}
              disabled={!startDate || !endDate || !selectedBranchId}
              color="primary"
              sx={{
                height: '36px',
                minWidth: '140px',
                fontSize: '0.8rem',
                textTransform: 'none'
              }}
            >
              Export
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default CustomersList;
