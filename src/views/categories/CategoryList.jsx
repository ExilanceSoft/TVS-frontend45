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

const CategoryList = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);
  const { currentRecords, PaginationOptions } = usePagination(filteredData);

  const hasEditPermission = hasPermission('ACCESSORY_CATEGORY', 'UPDATE');
  const hasDeletePermission = hasPermission('ACCESSORY_CATEGORY', 'DELETE');
  const showActionColumn = hasEditPermission || hasDeletePermission;

  useEffect(() => {
    fetchData();
  }, []);

  // const fetchData = async () => {
  //   try {
  //     const response = await axiosInstance.get(`/accessory-categories`);
  //     setData(response.data.data.categories);
  //     setFilteredData(response.data.data.categories);
  //   } catch (error) {
  //     console.log('Error fetching data', error);
  //   }
  // };

  const fetchData = async () => {
    try {
      const response = await axiosInstance.get('/accessory-categories');
      const categories = response.data.data.categories.map((cat) => ({
        ...cat,
        id: cat.id || cat._id
      }));
      setData(categories);
      setFilteredData(categories);
    } catch (error) {
      console.error('Error fetching data', error);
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
        await axiosInstance.delete(`/accessory-categories/${id}`);
        setData((prev) => prev.filter((cat) => cat.id !== id));
        fetchData();
        showSuccess();
      } catch (error) {
        console.error(error);
        showError(error);
      }
    }
  };

  return (
    <div className="table-container">
      <div className="table-header">
        <div className="search-icon-data">
          <input
            type="text"
            placeholder="Search.."
            onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('accessory_category'))}
          />
          <SearchOutlinedIcon />
        </div>
        {hasPermission('ACCESSORY_CATEGORY', 'CREATE') && (
          <Link to="/categories/add-category">
            <button className="new-user-btn">+ New Category</button>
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
                <th>Description</th>
                {showActionColumn && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {currentRecords.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ color: 'red' }}>
                    No category available
                  </td>
                </tr>
              ) : (
                currentRecords.map((category, index) => (
                  <tr key={category.id}>
                    <td>{index + 1}</td>
                    <td>{category.name}</td>
                    <td>{category.description}</td>

                    {showActionColumn && (
                      <td>
                        <button className="action-button" onClick={(event) => handleClick(event, category.id)}>
                          Action
                        </button>

                        <Menu id={`action-menu-${category.id}`} anchorEl={anchorEl} open={menuId === category.id} onClose={handleClose}>
                          {hasEditPermission && (
                            <Link className="Link" to={`/categories/update-category/${category.id}`}>
                              <MenuItem>Edit</MenuItem>
                            </Link>
                          )}
                          {hasDeletePermission && <MenuItem onClick={() => handleDelete(category.id)}>Delete</MenuItem>}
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
  );
};

export default CategoryList;
