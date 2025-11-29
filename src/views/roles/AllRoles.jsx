import { hasPermission } from 'utils/permissionUtils';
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

const AllRoles = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [expandedRows, setExpandedRows] = useState(new Set());
  const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);
  const { currentRecords, PaginationOptions } = usePagination(filteredData);

  const hasEditPermission = hasPermission('ROLE', 'UPDATE');
  const hasDeletePermission = hasPermission('ROLE', 'DELETE');
  const showActionColumn = hasEditPermission || hasDeletePermission;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get(`/roles`);
      const filteredRoles = response.data.data.filter((role) => role.name.toLowerCase() !== 'superadmin');
      setFilteredData(filteredRoles);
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

  const toggleRowExpansion = (id) => {
    const newExpandedRows = new Set(expandedRows);
    if (newExpandedRows.has(id)) {
      newExpandedRows.delete(id);
    } else {
      newExpandedRows.add(id);
    }
    setExpandedRows(newExpandedRows);
  };

  const handleDelete = async (id) => {
    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/roles/${id}`);
        setData(data.filter((role) => role.id !== id));
        fetchData();
        showSuccess();
      } catch (error) {
        console.log(error);
        showError(error);
      }
    }
  };

  const formatActionName = (action) => {
    const actionMap = {
      CREATE: 'Create',
      READ: 'View',
      UPDATE: 'Edit',
      DELETE: 'Delete',
      MANAGE: 'Manage'
    };
    return actionMap[action] || action;
  };

  const groupPermissionsByModule = (permissions) => {
    if (!permissions || !permissions.length) return {};

    return permissions.reduce((acc, permission) => {
      const module = permission.module || permission.resource;
      if (!acc[module]) {
        acc[module] = new Set();
      }
      acc[module].add(formatActionName(permission.action));
      return acc;
    }, {});
  };

  return (
    <div>
      <h4>All Roles</h4>
      <div className="table-container">
        <div className="table-header">
          <div className="search-icon-data">
            <input type="text" placeholder="Search.." onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('roles'))} />
            <SearchOutlinedIcon />
          </div>
          <div className="buttons"></div>
          {hasPermission('ROLE', 'CREATE') && (
            <Link to="/roles/create-role">
              <button className="new-user-btn">+ New Role</button>
            </Link>
          )}
        </div>
        <div className="table-responsive">
          <div className="table-wrapper">
            <table className="responsive-table" style={{ overflow: 'auto' }}>
              <thead className="table-header-fixed">
                <tr>
                  <th>Sr.no</th>
                  <th>Role name</th>
                  <th>Description</th>
                  <th>Permissions</th>
                  {showActionColumn && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {currentRecords.length === 0 ? (
                  <tr>
                    <td colSpan="5">No roles available</td>
                  </tr>
                ) : (
                  currentRecords.map((role, index) => {
                    const groupedPermissions = groupPermissionsByModule(role.permissions);
                    const modules = Object.keys(groupedPermissions);
                    const isExpanded = expandedRows.has(role._id);

                    return (
                      <>
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{role.name}</td>
                          <td>{role.description || '-'}</td>
                          <td>
                            {modules.length > 0 ? (
                              <div className="permissions-summary">
                                {modules.length} module{modules.length !== 1 ? 's' : ''} •{' '}
                                {Object.values(groupedPermissions).reduce((total, actions) => total + actions.size, 0)} permission
                                {Object.values(groupedPermissions).reduce((total, actions) => total + actions.size, 0) !== 1 ? 's' : ''}
                                <button className="toggle-details-btn" onClick={() => toggleRowExpansion(role._id)}>
                                  {isExpanded ? '▲ Hide' : '▼ Show'} details
                                </button>
                              </div>
                            ) : (
                              'No permissions'
                            )}
                          </td>
                          {showActionColumn && (
                            <td>
                              <button className="action-button" onClick={(event) => handleClick(event, role._id)}>
                                Action
                              </button>
                              <Menu id={`action-menu-${role._id}`} anchorEl={anchorEl} open={menuId === role._id} onClose={handleClose}>
                                {hasEditPermission && (
                                  <Link className="Link" to={`/roles/update-role/${role._id}`}>
                                    <MenuItem>Edit</MenuItem>
                                  </Link>
                                )}
                                {hasDeletePermission && <MenuItem onClick={() => handleDelete(role._id)}>Delete</MenuItem>}
                              </Menu>
                            </td>
                          )}
                        </tr>
                        {isExpanded && modules.length > 0 && (
                          <tr className="permissions-detail-row">
                            <td colSpan={showActionColumn ? 5 : 4}>
                              <div className="permissions-detail">
                                <h4>Permissions for {role.name}:</h4>
                                <div className="permissions-grid">
                                  {modules.map((module, idx) => (
                                    <div key={idx} className="module-permissions">
                                      <div className="module-name">{module}</div>
                                      <div className="module-actions">
                                        {Array.from(groupedPermissions[module]).map((action, actionIdx) => (
                                          <span key={actionIdx} className="action-badge">
                                            {action}
                                          </span>
                                        ))}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
        <PaginationOptions />
      </div>

      <style jsx>{`
        .permissions-summary {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .toggle-details-btn {
          background: none;
          border: none;
          color: #1890ff;
          cursor: pointer;
          font-size: 12px;
          padding: 0;
          text-decoration: underline;
        }
        .permissions-detail-row {
          border-top: none;
        }
        .permissions-detail {
          padding: 12px;
          background-color: #f9f9f9;
          border-radius: 4px;
          margin: 8px 0;
        }
        .permissions-detail h4 {
          margin: 0 0 12px 0;
          font-size: 14px;
          color: #333;
        }
        .permissions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 12px;
        }
        .module-permissions {
          padding: 8px;
          background: white;
          border-radius: 4px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        .module-name {
          font-weight: 600;
          margin-bottom: 6px;
          color: #555;
          font-size: 13px;
        }
        .module-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
        }
        .action-badge {
          padding: 2px 6px;
          background-color: #e6f7ff;
          border: 1px solid #91d5ff;
          border-radius: 10px;
          font-size: 11px;
          color: #1890ff;
        }
      `}</style>
    </div>
  );
};

export default AllRoles;
