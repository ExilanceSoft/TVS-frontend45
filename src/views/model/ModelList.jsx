import ImportCSV from 'views/csv/ImportCSV';
import '../../css/table.css';
import {
  React,
  useState,
  useEffect,
  Link,
  Menu,
  MenuItem,
  SearchOutlinedIcon,
  FontAwesomeIcon,
  getDefaultSearchFields,
  useTableFilter,
  usePagination,
  axiosInstance,
  FaCheckCircle,
  FaTimesCircle,
  confirmDelete
} from 'utils/tableImports';
import { faFilter } from '@fortawesome/free-solid-svg-icons';
import { useParams } from 'react-router-dom';
import { ClearIcon } from '@mui/x-date-pickers';
import { hasPermission } from 'utils/permissionUtils';

const ModelList = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [headers, setHeaders] = useState([]);
  const [branches, setBranches] = useState([]);
  const [subdealers, setSubdealers] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [selectedSubdealer, setSelectedSubdealer] = useState(null);
  const [isFiltered, setIsFiltered] = useState(false);
  const [showBranchFilterModal, setShowBranchFilterModal] = useState(false);
  const [tempSelectedBranch, setTempSelectedBranch] = useState(selectedBranch);
  const [tempSelectedSubdealer, setTempSelectedSubdealer] = useState(selectedSubdealer);
  const [branchFilterError, setBranchFilterError] = useState('');
  const { branchId } = useParams();
  const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);

  const { currentRecords, PaginationOptions } = usePagination(Array.isArray(filteredData) ? filteredData : []);

  const hasEditPermission = hasPermission('MODEL', 'UPDATE');
  const hasDeletePermission = hasPermission('MODEL', 'DELETE');
  const showActionColumn = hasEditPermission || hasDeletePermission;

  useEffect(() => {
    fetchData();
    fetchHeaders();
    fetchBranches();
    fetchSubdealers();
  }, []);

  const fetchData = async (branchId = null, subdealerId = null) => {
    try {
      let url = '/models/all/status';
      const params = {};

      if (branchId) {
        params.branch_id = branchId;
        setIsFiltered(true);
      } else if (subdealerId) {
        params.subdealer_id = subdealerId;
        setIsFiltered(true);
      } else {
        setIsFiltered(false);
      }

      const response = await axiosInstance.get(url, { params });
      let models = response.data.data?.models || response.data.data || [];

      models = models.map((model) => ({
        ...model,
        _id: model._id || model.id,
        prices: model.prices || []
      }));

      setData(models);
      setFilteredData(models);
    } catch (error) {
      console.error('Error fetching data', error);
      showError(error.message);
    }
  };

  const fetchHeaders = async () => {
    try {
      const response = await axiosInstance.get('/headers');
      setHeaders(response.data.data.headers);
    } catch (error) {
      console.log('Error fetching headers', error);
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

  const fetchSubdealers = async () => {
    try {
      const response = await axiosInstance.get('/subdealers');
      setSubdealers(response.data.data.subdealers || []);
    } catch (error) {
      console.log('Error fetching subdealers', error);
    }
  };

  const handleImportSuccess = () => {
    if (selectedSubdealer) {
      fetchData(null, selectedSubdealer);
    } else {
      fetchData(selectedBranch);
    }
  };

  const getBranchNameById = (branchId) => {
    const branch = branches.find((b) => b._id === branchId);
    return branch ? branch.name : '';
  };

  const getSubdealerNameById = (subdealerId) => {
    const subdealer = subdealers.find((s) => s._id === subdealerId);
    return subdealer ? subdealer.name : '';
  };

  const handleBranchFilter = () => {
    setTempSelectedBranch(selectedBranch);
    setTempSelectedSubdealer(selectedSubdealer);
    setShowBranchFilterModal(true);
  };

  const handleApplyBranchFilter = () => {
    setSelectedBranch(tempSelectedBranch);
    setSelectedSubdealer(tempSelectedSubdealer);

    if (tempSelectedSubdealer) {
      fetchData(null, tempSelectedSubdealer);
    } else {
      fetchData(tempSelectedBranch);
    }

    setShowBranchFilterModal(false);
  };

  const handleCancelBranchFilter = () => {
    setShowBranchFilterModal(false);
    setTempSelectedBranch(selectedBranch);
    setTempSelectedSubdealer(selectedSubdealer);
    setBranchFilterError('');
  };

  const clearFilters = () => {
    setSelectedBranch(null);
    setSelectedSubdealer(null);
    fetchData();
  };

  const getPriceForHeader = (model, headerId) => {
    if (!model.prices || !Array.isArray(model.prices)) return '-';

    const header = headers.find((h) => h._id === headerId);
    if (!header) return '-';
    const priceObj = model.prices.find((price) => price.header_key === header.header_key || price.header_id === headerId);

    return priceObj ? priceObj.value : '-';
  };

  const handleClick = (event, id) => {
    setAnchorEl(event.currentTarget);
    setMenuId(id);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setMenuId(null);
  };

  const handleStatusUpdate = async (modelId, newStatus) => {
    try {
      await axiosInstance.put(`/models/${modelId}/status`, {
        status: newStatus
      });
      setData((prevData) => prevData.map((model) => (model._id === modelId ? { ...model, status: newStatus } : model)));
      setFilteredData((prevData) => prevData.map((model) => (model._id === modelId ? { ...model, status: newStatus } : model)));

      showSuccess(`Status updated to ${newStatus}`);
    } catch (error) {
      console.log('Error updating status', error);
      showError(error.message);
    }
  };

  const handleDelete = async (id) => {
    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/models/${id}`);
        setData(data.filter((model) => (model._id || model.id) !== id));
        fetchData();
        showSuccess();
      } catch (error) {
        console.log(error);
        showError(error);
      }
    }
  };

  const getFilterText = () => {
    if (selectedBranch) {
      return `(Filtered by Branch: ${getBranchNameById(selectedBranch)})`;
    } else if (selectedSubdealer) {
      return `(Filtered by Subdealer: ${getSubdealerNameById(selectedSubdealer)})`;
    }
    return '';
  };

  return (
    <div>
      <h4>Models {getFilterText()}</h4>

      <div className="table-container">
        <div className="table-header">
          <div className="search-icon-data">
            <input type="text" placeholder="Search.." onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('models'))} />
            <SearchOutlinedIcon />
          </div>
          <div className="buttons">
            <button
              className={`btn2 ${isFiltered ? 'filter-active' : ''}`}
              title="Filter by Branch or Subdealer"
              onClick={handleBranchFilter}
            >
              <FontAwesomeIcon icon={faFilter} />
            </button>
            {(selectedBranch || selectedSubdealer) && (
              <button className="clear-filter-btn icon-btn" title="Clear Filter" onClick={clearFilters}>
                <ClearIcon /> Clear
              </button>
            )}
            <ImportCSV endpoint="/csv/import" onSuccess={handleImportSuccess} buttonText="Import Excel" />
          </div>
          {hasPermission('MODEL', 'CREATE') && (
            <Link to="/model/add-model">
              <button className="new-user-btn">+ New Model</button>
            </Link>
          )}
        </div>
        <div className="table-responsive">
          <div className="table-wrapper">
            <table className="responsive-table" style={{ overflow: 'auto' }}>
              <thead className="table-header-fixed">
                <tr>
                  <th>Sr.no</th>
                  <th>Model name</th>
                  <th>Discount</th>
                  {headers.map((header) => (
                    <th key={header._id}>{header.header_key} Price</th>
                  ))}
                  <th>Status</th>
                  {showActionColumn && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {currentRecords.length === 0 ? (
                  <tr>
                    <td colSpan={headers.length + 3}>No models available</td>
                  </tr>
                ) : (
                  currentRecords.map((model, index) => (
                    <tr key={model._id}>
                      <td>{index + 1}</td>
                      <td>{model.model_name}</td>
                      <td>{model.model_discount}</td>
                      {headers.map((header) => (
                        <td key={`${model._id}-${header.id}`}>{getPriceForHeader(model, header._id)}</td>
                      ))}
                      <td>
                        <span className={`status-text ${model.status}`}>
                          {model.status === 'active' ? (
                            <>
                              <FaCheckCircle className="status-icon active-icon" />
                            </>
                          ) : (
                            <>
                              <FaTimesCircle className="status-icon inactive-icon" />
                            </>
                          )}
                        </span>
                      </td>

                      {showActionColumn && (
                        <td>
                          <button className="action-button" onClick={(event) => handleClick(event, model._id)}>
                            Action
                          </button>
                          <Menu id={`action-menu-${model._id}`} anchorEl={anchorEl} open={menuId === model._id} onClose={handleClose}>
                            {hasEditPermission && (
                              <Link
                                className="Link"
                                to={`/model/update-model/${model._id}?branch_id=${
                                  selectedBranch || (model.prices && model.prices[0]?.branch_id) || ''
                                }`}
                              >
                                <MenuItem style={{ color: 'black' }}>Edit</MenuItem>
                              </Link>
                            )}

                            {hasEditPermission && (
                              <>
                                {model.status === 'active' ? (
                                  <MenuItem
                                    onClick={() => {
                                      handleStatusUpdate(model._id, 'inactive');
                                      handleClose();
                                    }}
                                  >
                                    Mark as Inactive
                                  </MenuItem>
                                ) : (
                                  <MenuItem
                                    onClick={() => {
                                      handleStatusUpdate(model._id, 'active');
                                      handleClose();
                                    }}
                                  >
                                    Mark as Active
                                  </MenuItem>
                                )}
                              </>
                            )}

                            {hasDeletePermission && <MenuItem onClick={() => handleDelete(model._id)}>Delete</MenuItem>}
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
      </div>
      {showBranchFilterModal && (
        <div className="custom-modal">
          <div className="custom-modal-content">
            <div className="custom-modal-header">
              <h3 className="custom-modal-title">Filter Models</h3>
            </div>
            <div className="custom-modal-body">
              <label htmlFor="branch-select" style={{ display: 'block', marginBottom: '8px', textAlign: 'left' }}>
                Select Branch
              </label>
              <select
                id="branch-select"
                className="custom-modal-select"
                value={tempSelectedBranch || ''}
                onChange={(e) => {
                  setTempSelectedBranch(e.target.value || null);
                  // Clear subdealer when selecting a branch
                  if (e.target.value) setTempSelectedSubdealer(null);
                }}
              >
                <option value="">-- All Branches --</option>
                {branches.map((branch) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.name}
                  </option>
                ))}
              </select>

              <label htmlFor="subdealer-select" style={{ display: 'block', marginBottom: '8px', textAlign: 'left', marginTop: '15px' }}>
                Select Subdealer
              </label>
              <select
                id="subdealer-select"
                className="custom-modal-select"
                value={tempSelectedSubdealer || ''}
                onChange={(e) => {
                  setTempSelectedSubdealer(e.target.value || null);
                  // Clear branch when selecting a subdealer
                  if (e.target.value) setTempSelectedBranch(null);
                }}
              >
                <option value="">-- All Subdealers --</option>
                {subdealers.map((subdealer) => (
                  <option key={subdealer._id} value={subdealer._id}>
                    {subdealer.name}
                  </option>
                ))}
              </select>

              {branchFilterError && <div className="custom-modal-error">{branchFilterError}</div>}
            </div>
            <div className="custom-modal-footer">
              <button className="custom-modal-button custom-modal-button-cancel" onClick={handleCancelBranchFilter}>
                Cancel
              </button>
              <button className="custom-modal-button custom-modal-button-confirm" onClick={handleApplyBranchFilter}>
                Apply Filter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModelList;
