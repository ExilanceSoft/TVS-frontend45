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

const ColorList = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);
  const { currentRecords, PaginationOptions } = usePagination(filteredData);

  const hasEditPermission = hasPermission('COLOR', 'UPDATE');
  const hasDeletePermission = hasPermission('COLOR', 'DELETE');
  const showActionColumn = hasEditPermission || hasDeletePermission;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get(`/colors`);
      setData(response.data.data.colors);
      setFilteredData(response.data.data.colors);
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
        await axiosInstance.delete(`/colors/${id}`);
        setData(data.filter((color) => color.id !== id));
        fetchData();
        showSuccess();
      } catch (error) {
        console.log(error);
        showError(error);
      }
    }
  };
  return (
    <div>
      <h4>Colors</h4>
      <div className="table-container">
        <div className="table-header">
          <div className="search-icon-data">
            <input type="text" placeholder="Search.." onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('color'))} />
            <SearchOutlinedIcon />
          </div>
          {hasPermission('COLOR', 'CREATE') && (
            <Link to="/color/add-color">
              <button className="new-user-btn">+ New Color</button>
            </Link>
          )}
        </div>
        <div className="table-responsive">
          <div className="table-wrapper">
            <table className="responsive-table" style={{ overflow: 'auto' }}>
              <thead className="table-header-fixed">
                <tr>
                  <th>Sr.no</th>
                  <th>Color name</th>
                  <th>Model</th>
                  {showActionColumn && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {currentRecords.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ color: 'red' }}>
                      No colours available
                    </td>
                  </tr>
                ) : (
                  currentRecords.map((color, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{color.name}</td>
                      <td>{color.models && color.models.length > 0 ? color.models.map((model) => model.model_name).join(', ') : ''}</td>

                      {showActionColumn && (
                        <td>
                          <button className="action-button" onClick={(event) => handleClick(event, color.id)}>
                            Action
                          </button>
                          <Menu id={`action-menu-${color.id}`} anchorEl={anchorEl} open={menuId === color.id} onClose={handleClose}>
                            {hasEditPermission && (
                              <Link className="Link" to={`/color/update-color/${color.id}`}>
                                <MenuItem style={{ color: 'black' }}>Edit</MenuItem>
                              </Link>
                            )}
                            {hasDeletePermission && <MenuItem onClick={() => handleDelete(color.id)}>Delete</MenuItem>}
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
    </div>
  );
};

export default ColorList;
