import '../../css/table.css';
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
  confirmDelete,
  showError,
  showSuccess,
  axiosInstance
} from 'utils/tableImports';
import QRCode from 'react-qr-code';
import '../../css/importCsv.css';
import ImportInwardCSV from 'views/csv/ImportInwardCSV';
import { hasPermission } from 'utils/permissionUtils';
import FilterListIcon from '@mui/icons-material/FilterList';

const InventoryList = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);
  const { currentRecords, PaginationOptions } = usePagination(filteredData);
  const [csvDialogOpen, setCsvDialogOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('');
  const [branches, setBranches] = useState([]);
  const [selectedBranchId, setSelectedBranchId] = useState('');
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [filterType, setFilterType] = useState('');
  const [filterBranchId, setFilterBranchId] = useState('');
  const [isFilterApplied, setIsFilterApplied] = useState(false);

  const hasEditPermission = hasPermission('VEHICLE_INWARD', 'UPDATE');
  const hasDeletePermission = hasPermission('VEHICLE_INWARD', 'DELETE');
  const showActionColumn = hasEditPermission || hasDeletePermission;

  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const branchId = storedUser.branch?._id;
  const userRole = localStorage.getItem('userRole');

  useEffect(() => {
    fetchData();
    fetchBranches();
  }, []);

  // const fetchData = async (type = '', branchId = '') => {
  //   try {
  //     let url = '/vehicles';
  //     if (type && branchId) {
  //       url += `?type=${type}&location=${branchId}`;
  //     }

  //     const response = await axiosInstance.get(url);
  //     const nonSoldVehicles = response.data.data.vehicles.filter(
  //       (vehicle) => vehicle.status !== 'sold' && vehicle.status !== 'Sold' && vehicle.status !== 'SOLD'
  //     );

  //     setData(nonSoldVehicles);
  //     setFilteredData(nonSoldVehicles);
  //   } catch (error) {
  //     console.log('Error fetching data', error);
  //   }
  // };

  const fetchData = async (type = '', branchParam = branchId) => {
    try {
      let url = '/vehicles';

      if (userRole !== 'SUPERADMIN') {
        // Normal users: filter by branch
        if (type && branchParam) {
          url += `?type=${type}&location=${branchParam}`;
        } else if (branchParam) {
          url += `?location=${branchParam}`;
        }
      } else {
        // Superadmin: no branch filter
        if (type) {
          url += `?type=${type}`;
        }
      }

      const response = await axiosInstance.get(url);

      const nonSoldVehicles = response.data.data.vehicles.filter((vehicle) => vehicle.status?.toLowerCase() !== 'sold');

      setData(nonSoldVehicles);
      setFilteredData(nonSoldVehicles);
    } catch (error) {
      console.log('Error fetching data', error);
    }
  };

  const fetchBranches = async () => {
    try {
      const response = await axiosInstance.get('/branches');
      setBranches(response.data.data || []);
    } catch (error) {
      console.log('Error fetching branches', error);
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

  const handleDelete = async (id) => {
    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/vehicles/${id}`);
        setData(data.filter((vehicle) => vehicle.id !== id));
        fetchData();
        showSuccess();
      } catch (error) {
        console.log(error);
        showError(error);
      }
    }
  };

  const handleImportSuccess = () => {
    fetchData();
  };

  const applyFilter = () => {
    if (filterType && filterBranchId) {
      fetchData(filterType, filterBranchId);
      setIsFilterApplied(true);
      setFilterModalOpen(false);
    } else {
      showError('Please select both type and branch to apply filter');
    }
  };

  const clearFilter = () => {
    setFilterType('');
    setFilterBranchId('');
    setIsFilterApplied(false);
    fetchData();
  };

  return (
    <div>
      <h4>Inwarded Stock</h4>
      <div className="table-container">
        <div className="table-header">
          <div className="search-icon-data">
            <input type="text" placeholder="Search.." onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('inward'))} />
            <SearchOutlinedIcon />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            {/* Filter Button */}
            <button className="filter-btn" onClick={() => setFilterModalOpen(true)}>
              <FilterListIcon /> Filter
            </button>

            {hasPermission('VEHICLE_INWARD', 'CREATE', 'READ') && (
              <button className="new-user-btn" onClick={() => setCsvDialogOpen(true)}>
                Export Excel
              </button>
            )}

            {hasPermission('VEHICLE_INWARD', 'CREATE') && (
              <>
                <ImportInwardCSV endpoint="/vehicles/import-excel" onSuccess={handleImportSuccess} buttonText="Import Excel" />
                <Link to="/inward-stock">
                  <button className="new-user-btn">+ New Stock</button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Filter Status Display */}
        {isFilterApplied && (
          <div style={{ margin: '10px 0', padding: '10px', backgroundColor: '#f0f8ff', borderRadius: '4px' }}>
            <span>Applied Filters: </span>
            <span style={{ fontWeight: 'bold' }}>
              Type: {filterType}, Branch: {branches.find((b) => b._id === filterBranchId)?.name || ''}
            </span>
            <button
              onClick={clearFilter}
              style={{
                marginLeft: '10px',
                padding: '2px 8px',
                backgroundColor: '#ff6b6b',
                color: 'white',
                border: 'none',
                borderRadius: '4px'
              }}
            >
              Clear Filter
            </button>
          </div>
        )}

        <div className="table-responsive">
          <div className="table-wrapper">
            <table className="responsive-table" style={{ overflow: 'auto' }}>
              <thead className="table-header-fixed">
                <tr>
                  <th>Sr.no</th>
                  <th>Unload Location</th>
                  <th>Inward Date</th>
                  <th>Type</th>
                  <th>Vehicle Model</th>
                  <th>Color</th>
                  <th>Battery No</th>
                  <th>Key No</th>
                  <th>Chassis No</th>
                  <th>Engine No</th>
                  <th>Motor No</th>
                  <th>Charger No</th>
                  <th>QR Code</th>
                  <th>Current Status</th>
                  {showActionColumn && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {currentRecords.length === 0 ? (
                  <tr>
                    <td colSpan="15" style={{ color: 'red' }}>
                      No inward details available
                    </td>
                  </tr>
                ) : (
                  currentRecords.map((vehicle, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{vehicle.unloadLocation?.name || ''}</td>
                      <td>{new Date(vehicle.createdAt).toLocaleDateString()}</td>
                      <td>{vehicle.type}</td>
                      <td>{vehicle.modelName || ''}</td>
                      <td>{vehicle.color?.name || vehicle.color?.id}</td>
                      <td>{vehicle.batteryNumber}</td>
                      <td>{vehicle.keyNumber}</td>
                      <td>{vehicle.chassisNumber}</td>
                      <td>{vehicle.engineNumber}</td>
                      <td>{vehicle.motorNumber}</td>
                      <td>{vehicle.chargerNumber}</td>
                      <td>
                        {vehicle.qrCode ? <QRCode value={vehicle.qrCode} size={50} bgColor="#FFFFFF" fgColor="#000000" level="H" /> : 'N/A'}
                      </td>
                      <td>
                        <span className={`status-badge ${vehicle.status.toLowerCase()}`}>{vehicle.status}</span>
                      </td>
                      {showActionColumn && (
                        <td>
                          <button className="action-button" onClick={(event) => handleClick(event, vehicle.id)}>
                            Action
                          </button>
                          <Menu id={`action-menu-${vehicle.id}`} anchorEl={anchorEl} open={menuId === vehicle.id} onClose={handleClose}>
                            {hasEditPermission && (
                              <Link className="Link" to={`/update-inward/${vehicle.id}`}>
                                <MenuItem>Edit</MenuItem>
                              </Link>
                            )}
                            {hasDeletePermission && <MenuItem onClick={() => handleDelete(vehicle.id)}>Delete</MenuItem>}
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
        <PaginationOptions />

        {filterModalOpen && (
          <div className="modal-backdrop">
            <div className="header-modal-content">
              <h5>Filter Vehicles</h5>

              <div style={{ marginBottom: '15px' }}>
                <label>Type:</label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  style={{ padding: '8px', width: '100%', marginTop: '5px' }}
                >
                  <option value="">-- Select Type --</option>
                  <option value="EV">EV</option>
                  <option value="ICE">ICE</option>
                </select>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>Branch:</label>
                <select
                  value={filterBranchId}
                  onChange={(e) => setFilterBranchId(e.target.value)}
                  style={{ padding: '8px', width: '100%', marginTop: '5px' }}
                >
                  <option value="">-- Select Branch --</option>
                  {branches.map((branch) => (
                    <option key={branch._id} value={branch._id}>
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                <button
                  onClick={() => setFilterModalOpen(false)}
                  className="custom-modal-button custom-modal-button-cancel"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button onClick={applyFilter} className="custom-modal-button custom-modal-button-confirm" style={{ flex: 1 }}>
                  Apply Filter
                </button>
              </div>
            </div>
          </div>
        )}

        {csvDialogOpen && (
          <div className="modal-backdrop">
            <div className="header-modal-content">
              <h3>Export Excel</h3>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                style={{ padding: '8px', width: '100%', marginBottom: '15px', marginTop: '10px' }}
              >
                <option value="">-- Select Model Type --</option>
                <option value="EV">EV</option>
                <option value="ICE">ICE</option>
              </select>

              <select
                value={selectedBranchId}
                onChange={(e) => setSelectedBranchId(e.target.value)}
                style={{ padding: '8px', width: '100%', marginBottom: '15px' }}
              >
                <option value="">-- Select Branch --</option>
                {branches.map((branch) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.name}
                  </option>
                ))}
              </select>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                <button
                  onClick={() => setCsvDialogOpen(false)}
                  className="custom-modal-button custom-modal-button-cancel"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  onClick={async () => {
                    if (!selectedType) {
                      showError('Please select a type.');
                      return;
                    }
                    if (!selectedBranchId) {
                      showError('Please select a branch.');
                      return;
                    }
                    try {
                      const response = await axiosInstance.get(
                        `/vehicles/export-excel?&type=${selectedType}&branch_id=${selectedBranchId}`,
                        {
                          responseType: 'blob'
                        }
                      );
                      const url = window.URL.createObjectURL(new Blob([response.data]));
                      const link = document.createElement('a');
                      link.href = url;
                      link.setAttribute('download', `exported_data_${selectedType}.xlsx`);
                      document.body.appendChild(link);
                      link.click();
                      link.remove();
                      setCsvDialogOpen(false);
                      setSelectedType('');
                      setSelectedBranchId('');
                    } catch (error) {
                      console.error('Excel export failed:', error);
                      showError('Failed to export Excel.');
                      setCsvDialogOpen(false);
                    }
                  }}
                  className="custom-modal-button custom-modal-button-confirm"
                  style={{ flex: 1 }}
                >
                  Export
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryList;
