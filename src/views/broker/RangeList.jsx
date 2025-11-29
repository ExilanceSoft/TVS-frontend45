import { hasPermission } from 'utils/permissionUtils';
import '../../css/table.css';
import {
  React,
  useEffect,
  SearchOutlinedIcon,
  getDefaultSearchFields,
  useTableFilter,
  usePagination,
  axiosInstance,
  confirmDelete,
  showSuccess,
  showError
} from 'utils/tableImports';

const RangeList = ({ ranges, onDelete }) => {
  const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);
  const { currentRecords, PaginationOptions } = usePagination(filteredData || []);

  const hasDeletePermission = hasPermission('BROKER', 'DELETE');
  const showActionColumn = hasDeletePermission;

  useEffect(() => {
    const rangeData = Array.isArray(ranges) ? ranges : [];
    setData(rangeData);
    setFilteredData(rangeData);
  }, [ranges]);

  const handleDelete = async (id) => {
    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/commission-ranges/${id}`);
        onDelete();
        showSuccess('range deleted successfully!');
      } catch (error) {
        console.log('Delete error:', error);
        showError(error.response?.data?.message || 'Failed to delete range ');
      }
    }
  };

  return (
    <div className="table-container" style={{ marginTop: '20px' }}>
      {' '}
      <div className="table-header">
        <div className="search-icon-data">
          <input
            type="text"
            placeholder="Search range modes..."
            onChange={(e) => handleFilter(e.target.value, getDefaultSearchFields('range'))}
          />
          <SearchOutlinedIcon />
        </div>
      </div>
      <div className="table-responsive">
        <div className="table-wrapper">
          <table className="responsive-table">
            <thead className="table-header-fixed">
              <tr>
                <th>Sr.no</th>
                <th>Min Amount</th>
                <th>Max Amount</th>
                {showActionColumn && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {currentRecords && currentRecords.length === 0 ? (
                <tr>
                  <td colSpan="3" style={{ color: 'red', textAlign: 'center' }}>
                    {' '}
                    No range modes available
                  </td>
                </tr>
              ) : (
                currentRecords.map((range, index) => (
                  <tr key={range.id || index}>
                    <td>{index + 1}</td>
                    <td>{range.minAmount}</td>
                    <td>{range.maxAmount}</td>
                    {showActionColumn && (
                      <td>
                        {hasDeletePermission && (
                          <button className="action-button delete-button" onClick={() => handleDelete(range._id)} title="Delete range mode">
                            Delete
                          </button>
                        )}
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

export default RangeList;
