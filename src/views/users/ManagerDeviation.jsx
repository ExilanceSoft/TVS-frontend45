import { exportToUserCsv, exportToUserPdf } from 'utils/tableExports';
import '../../css/table.css';
import {
  React,
  useState,
  useEffect,
  Link,
  Menu,
  MenuItem,
  SearchOutlinedIcon,
  FaCheckCircle,
  FaTimesCircle,
  getDefaultSearchFields,
  useTableFilter,
  usePagination,
  confirmDelete,
  showError,
  showSuccess,
  axiosInstance
} from 'utils/tableImports';

const ManagerDeviation = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [loading, setLoading] = useState(true);
  const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);

  const { currentRecords, PaginationOptions } = usePagination(filteredData);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/users`);

      // Map and filter for managers only
      const users = response.data.data
        .map((user) => ({
          ...user,
          id: user._id || user.id,
          primaryRole: user.roles?.[0]?.name || 'No Role',
          branchName: user.branchDetails?.name || user.branch || 'N/A',
          subdealerName: user.subdealerDetails?.name || ''
        }))
        .filter((user) => user.roles?.some((role) => role.name.toUpperCase() === 'MANAGER'));

      setData(users);
      setFilteredData(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      showError('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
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

  const formatDate = (dateString) => {
    if (!dateString) return 'Never logged in';
    const date = new Date(dateString);
    return date.toLocaleString();
  };
  const handleDelete = async (id) => {
    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/users/${id}`);
        setData(data.filter((user) => user.id !== id));
        fetchData();
        showSuccess();
      } catch (error) {
        console.log(error);
        let message = 'Failed to delete. Please try again.';

        if (error.response) {
          const res = error.response.data;
          message = res.message || res.error || message;
        } else if (error.request) {
          message = 'No response from server. Please check your network.';
        } else if (error.message) {
          message = error.message;
        }

        showError(message);
      }
    }
  };

  const getRoleNames = (roles) => {
    if (!roles || !roles.length) return 'No Role';
    return roles.map((role) => role.name).join(', ');
  };
  return (
    <div className="table-container">
      <div className="table-header">
        <div className="search-icon-data">
          <input type="text" placeholder="Search.." onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('users'))} />
          <SearchOutlinedIcon />
        </div>
      </div>
      <div className="table-responsive">
        <div className="table-wrapper">
          <table className="responsive-table" style={{ overflow: 'auto' }}>
            <thead className="table-header-fixed">
              <tr>
                <th>Sr.no</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile number</th>
                <th>Branch</th>
                <th>Role(s)</th>
                <th>Deviation Amount</th>
                <th>Deviation Limit</th>
                <th>Current Deviation Usage</th>
                {/* <th>Last login</th>
                <th>Is active</th>
                <th>Action</th> */}
              </tr>
            </thead>
            <tbody>
              {currentRecords.length === 0 ? (
                <tr>
                  <td colSpan="4">No users available</td>
                </tr>
              ) : (
                currentRecords.map((user, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.mobile}</td>
                    <td>{user.branchName}</td>
                    <td>{getRoleNames(user.roles)}</td>
                    <td>{user.totalDeviationAmount || '0'}</td>
                    <td>{user.perTransactionDeviationLimit || '0'}</td>
                    <td>{user.currentDeviationUsage || '0'}</td>
                    {/* <td>{formatDate(user.lastLogin)}</td>
                    <td>
                      <span className={`status-badge ${user.status.toLowerCase()} user-status`}>{user.status}</span>
                    </td>
                    <td>
                      <button className="action-button" onClick={(event) => handleClick(event, user.id)}>
                        Action
                      </button>
                      <Menu id={`action-menu-${user.id}`} anchorEl={anchorEl} open={menuId === user.id} onClose={handleClose}>
                        <Link className="Link" to={`/users/update-user/${user.id}`}>
                          <MenuItem>Edit</MenuItem>
                        </Link>
                        <MenuItem onClick={() => handleDelete(user.id)}>Delete</MenuItem>
                      </Menu>
                    </td> */}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <PaginationOptions />
    </div>
  );
};

export default ManagerDeviation;
