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
import { CFormSwitch } from '@coreui/react';

const BrokerList = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);

  const { currentRecords, PaginationOptions } = usePagination(filteredData);
  const hasEditPermission = hasPermission('BROKER', 'UPDATE');
  const hasDeletePermission = hasPermission('BROKER', 'DELETE');
  const showActionColumn = hasEditPermission || hasDeletePermission;

  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const branchId = storedUser.branch?._id;
  const userRole = localStorage.getItem('userRole');

  useEffect(() => {
    fetchData();
  }, []);

  // const fetchData = async () => {
  //   try {
  //     const response = await axiosInstance.get(`/brokers`);
  //     setData(response.data.data);
  //     setFilteredData(response.data.data);
  //   } catch (error) {
  //     console.log('Error fetching data', error);
  //   }
  // };

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get(`/brokers`);
      const allBrokers = response.data.data;

      let filtered = allBrokers;

      // Only filter by branch if user is NOT superadmin and has a branchId
      if (userRole !== 'SUPERADMIN' && branchId) {
        filtered = allBrokers
          .map((broker) => ({
            ...broker,
            branches: broker.branches.filter((br) => br.branch?._id === branchId)
          }))
          .filter((broker) => broker.branches.length > 0);
      }

      setData(filtered);
      setFilteredData(filtered);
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
  const handleDelete = async (id) => {
    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/brokers/${id}`);
        setData(data.filter((broker) => broker.id !== id));
        fetchData();
        showSuccess();
      } catch (error) {
        console.log(error);
        showError(error);
      }
    }
  };

  const formatCommissionRanges = (commissionConfigurations) => {
    const variableConfig = commissionConfigurations.find((config) => config.commissionType === 'VARIABLE');

    if (!variableConfig || !variableConfig.commissionRanges || variableConfig.commissionRanges.length === 0) {
      return 'N/A';
    }

    return variableConfig.commissionRanges.map((range, index) => (
      <span key={index}>
        ₹{range.commissionRangeMaster.minAmount} - ₹{range.commissionRangeMaster.maxAmount}: ₹{range.amount}
        {index < variableConfig.commissionRanges.length - 1 && <br />}
      </span>
    ));
  };
  const getFixedCommission = (commissionConfigurations) => {
    const fixedConfig = commissionConfigurations.find((config) => config.commissionType === 'FIXED');

    return fixedConfig ? `₹${fixedConfig.fixedCommission}` : 'N/A';
  };

  const getCommissionTypes = (commissionConfigurations) => {
    return commissionConfigurations
      .filter((config) => config.isActive)
      .map((config) => config.commissionType)
      .join(', ');
  };

  const handleOtpToggle = async (brokerId, currentOtpStatus) => {
    try {
      await axiosInstance.post(`/brokers/${brokerId}/toggle-otp`);
      const updatedData = data.map((broker) => {
        if (broker.id === brokerId) {
          return {
            ...broker,
            otp_required: !currentOtpStatus
          };
        }
        return broker;
      });

      setData(updatedData);
      setFilteredData(updatedData);
      showSuccess('OTP requirement updated successfully!');
    } catch (error) {
      console.error('Error toggling OTP:', error);
      showError('Failed to update OTP requirement', error);

      fetchData();
    }
  };
  return (
    <div>
      <h4>Brokers</h4>
      <div className="table-container">
        <div className="table-header">
          <div className="search-icon-data">
            <input type="text" placeholder="Search.." onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('broker'))} />
            <SearchOutlinedIcon />
          </div>
          {hasPermission('BROKER', 'CREATE') && (
            <Link to="/broker/add-broker">
              <button className="new-user-btn">+ New Broker</button>
            </Link>
          )}
        </div>
        <div className="table-responsive">
          <div className="table-wrapper">
            <table className="responsive-table" style={{ overflow: 'auto' }}>
              <thead className="table-header-fixed">
                <tr>
                  <th>Sr.no</th>
                  <th>Name</th>
                  <th>Mobile Number</th>
                  <th>Email</th>
                  <th>Branch</th>
                  <th>Commission Type</th>
                  <th>Fixed Commission</th>
                  <th>Commission Ranges</th>
                  <th>OTP Required?</th>
                  {showActionColumn && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {currentRecords.length === 0 ? (
                  <tr>
                    <td colSpan="10" style={{ color: 'red' }}>
                      No Broker available
                    </td>
                  </tr>
                ) : (
                  currentRecords.flatMap((broker, index) => {
                    const otp_required = broker.otp_required;
                    return broker.branches.map((branch, branchIndex) => {
                      const activeConfigs = branch.commissionConfigurations.filter((config) => config.isActive);

                      return (
                        <tr key={`${broker.id}-${branchIndex}`}>
                          {branchIndex === 0 ? (
                            <>
                              <td rowSpan={broker.branches.length}>{index + 1}</td>
                              <td rowSpan={broker.branches.length}>{broker.name}</td>
                              <td rowSpan={broker.branches.length}>{broker.mobile}</td>
                              <td rowSpan={broker.branches.length}>{broker.email}</td>
                            </>
                          ) : null}

                          <td>{branch.branch?.name || ''}</td>
                          <td>{getCommissionTypes(activeConfigs)}</td>
                          <td>
                            {activeConfigs.some((config) => config.commissionType === 'FIXED') ? getFixedCommission(activeConfigs) : 'N/A'}
                          </td>
                          <td style={{ whiteSpace: 'normal', lineHeight: '1.5' }}>
                            {activeConfigs.some((config) => config.commissionType === 'VARIABLE')
                              ? formatCommissionRanges(activeConfigs)
                              : 'N/A'}
                          </td>

                          {branchIndex === 0 ? (
                            <>
                              <td rowSpan={broker.branches.length}>
                                <CFormSwitch
                                  className="custom-switch-toggle"
                                  checked={otp_required}
                                  onChange={() => handleOtpToggle(broker.id, otp_required)}
                                />
                              </td>
                              {showActionColumn && (
                                <td rowSpan={broker.branches.length}>
                                  <button className="action-button" onClick={(event) => handleClick(event, broker.id)}>
                                    Action
                                  </button>
                                  <Menu
                                    id={`action-menu-${broker.id}`}
                                    anchorEl={anchorEl}
                                    open={menuId === broker.id}
                                    onClose={handleClose}
                                  >
                                    {hasEditPermission && (
                                      <Link className="Link" to={`/broker/update-broker/${broker.id}`}>
                                        <MenuItem>Edit</MenuItem>
                                      </Link>
                                    )}

                                    {hasDeletePermission && <MenuItem onClick={() => handleDelete(broker.id)}>Delete</MenuItem>}
                                  </Menu>
                                </td>
                              )}
                            </>
                          ) : null}
                        </tr>
                      );
                    });
                  })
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

export default BrokerList;
