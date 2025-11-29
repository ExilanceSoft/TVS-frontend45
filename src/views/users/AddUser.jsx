// import React, { useState, useEffect } from 'react';
// import '../../css/form.css';
// import '../../css/permission.css';
// import {
//   CInputGroup,
//   CInputGroupText,
//   CFormInput,
//   CFormSelect,
//   CButton,
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CFormCheck,
//   CButtonGroup,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CSpinner
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilDollar, cilEnvelopeClosed, cilLocationPin, cilPhone, cilUser, cilSearch } from '@coreui/icons';
// import { useNavigate, useParams } from 'react-router-dom';
// import { showError, showFormSubmitError, showFormSubmitToast } from 'utils/sweetAlerts';
// import axiosInstance from 'axiosInstance';
// import { jwtDecode } from 'jwt-decode';

// function AddUser() {
//   const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
//   const hasBranch = !!storedUser.branch?._id;
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     mobile: '',
//     type: '',
//     branch: hasBranch ? storedUser.branch?._id : '',
//     subdealer: '',
//     roleId: '',
//     discount: '',
//     totalDeviationAmount: '',
//     perTransactionDeviationLimit: '',
//     permissions: []
//   });
//   const [roles, setRoles] = useState([]);
//   const [branches, setBranches] = useState([]);
//   const [subdealers, setSubdealers] = useState([]);
//   const [permissionsData, setPermissionsData] = useState([]);
//   const [availableActions, setAvailableActions] = useState([]);
//   const [errors, setErrors] = useState({});
//   const [showPermissions, setShowPermissions] = useState(false);
//   const [isLoadingPermissions, setIsLoadingPermissions] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [activeModule, setActiveModule] = useState(null);
//   const navigate = useNavigate();
//   const { id } = useParams();

//   const mainModules = {
//     Masters: [
//       'ACCESSORY',
//       'ACCESSORY_CATEGORY',
//       'ATTACHMENTS',
//       'BRANCH',
//       'BROKER',
//       'COLOR',
//       'CSV',
//       'DECLARATION',
//       'EMPLOYEE',
//       'FINANCE_PROVIDER',
//       'HEADER',
//       'INSURANCE',
//       'INSURANCE_PROVIDER',
//       'MODEL',
//       'OFFER',
//       'RTO',
//       'SUBDEALERMODEL',
//       'TERMS_CONDITION'
//     ],
//     Purchase: ['VEHICLE_INWARD', 'STOCK_TRANSFER'],
//     Sales: ['BOOKING', 'FINANCE_LETTER', 'KYC'],
//     Fund_Management: ['CASH_VOUCHER', 'CONTRA_VOUCHER', 'EXPENSE_ACCOUNT', 'WORKSHOP_RECEIPT'],
//     Fund_Master: ['BANK', 'BANK_SUB_PAYMENT_MODE', 'CASH_LOCATION', 'EXPENSE_ACCOUNT'],
//     Accessory_Billing: ['ACCESSORY_BILLING'],
//     Account: ['LEDGER', 'BROKER_LEDGER'],
//     Insurance: ['INSURANCE'],
//     Rto: ['RTO_PROCESS'],
//     Subdealer_Master: ['SUBDEALER', 'SUBDEALER_COMMISSION', 'SUBDEALERMODEL'],
//     Subdealer_Accounts: ['SUBDEALER_ON_ACCOUNT', 'SUBDEALER_COMMISSION'],
//     Quotation: ['CUSTOMER', 'QUOTATION'],
//     User_Management: ['PERMISSION', 'ROLE', 'SUBDEALER', 'USER', 'USER_BUFFER', 'USER_STATUS']
//   };

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       try {
//         const decoded = jwtDecode(token);
//         if (decoded && decoded.user_id) {
//           setFormData((prevData) => ({
//             ...prevData,
//             created_by: decoded.user_id
//           }));
//         }
//       } catch (error) {
//         console.error('Invalid token:', error);
//       }
//     }
//   }, []);

//   useEffect(() => {
//     if (id) {
//       fetchUser(id);
//     }
//     fetchRoles();
//     fetchBranches();
//     fetchSubdealers();
//     fetchAllPermissions();
//   }, [id]);

//   const fetchUser = async (id) => {
//     try {
//       const res = await axiosInstance.get(`/users/${id}`);
//       const userData = res.data.data;
//       const normalizedData = {
//         name: userData.name,
//         email: userData.email,
//         mobile: userData.mobile,
//         type: userData.branchDetails ? 'branch' : 'subdealer',
//         branch: userData.branchDetails?._id || '',
//         subdealer: userData.subdealerDetails?._id || '',
//         roleId: userData.roles[0]?._id || '',
//         discount: userData.discount || '',
//         permissions: userData.permissions?.map((p) => p.permission) || [],
//         totalDeviationAmount: userData.totalDeviationAmount || '',
//         perTransactionDeviationLimit: userData.perTransactionDeviationLimit || ''
//       };
//       setFormData(normalizedData);
//       if (normalizedData.roleId) {
//         setShowPermissions(true);
//       }
//     } catch (error) {
//       console.error('Error fetching users', error);
//     }
//   };

//   const fetchRoles = async () => {
//     try {
//       const response = await axiosInstance.get('/roles');
//       setRoles(response.data.data || []);
//     } catch (error) {
//       console.error('Error fetching roles:', error);
//       showFormSubmitError(error);
//     }
//   };

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data || []);
//     } catch (error) {
//       console.error('Error fetching branches:', error);
//       showError(error);
//     }
//   };

//   const fetchSubdealers = async () => {
//     try {
//       const response = await axiosInstance.get('/subdealers');
//       setSubdealers(response.data.data.subdealers || []);
//     } catch (error) {
//       console.error('Error fetching subdealers:', error);
//       showError(error);
//     }
//   };

//   const fetchAllPermissions = async () => {
//     try {
//       const res = await axiosInstance.get('/permissions');
//       setPermissionsData(res.data.data);

//       const actions = [...new Set(res.data.data.map((p) => p.action))];
//       setAvailableActions(actions);
//     } catch (error) {
//       console.error('Error fetching permissions:', error);
//     }
//   };

//   const fetchRolePermissions = async (roleId) => {
//     setIsLoadingPermissions(true);
//     try {
//       const res = await axiosInstance.get(`/roles/${roleId}`);
//       const rolePermissions = res.data.data.permissions || [];
//       setFormData((prev) => ({
//         ...prev,
//         permissions: [...new Set([...prev.permissions, ...rolePermissions.map((p) => p._id)])]
//       }));
//     } catch (error) {
//       console.error('Error fetching role permissions:', error);
//     } finally {
//       setIsLoadingPermissions(false);
//     }
//   };

//   const handleChange = async (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({ ...prevData, [name]: value }));
//     setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));

//     if (name === 'type') {
//       setFormData((prev) => ({
//         ...prev,
//         branch: '',
//         subdealer: ''
//       }));
//     }

//     if (name === 'roleId') {
//       setShowPermissions(true);
//       if (value) {
//         await fetchRolePermissions(value);
//       } else {
//         setFormData((prev) => ({ ...prev, permissions: [] }));
//       }
//     }
//   };

//   const handleRoleChange = async (e) => {
//     const { value } = e.target;
//     setFormData((prev) => ({ ...prev, roleId: value }));
//     setErrors((prev) => ({ ...prev, roleId: '' }));

//     if (value) {
//       setShowPermissions(true);
//       if (!id) {
//         await fetchRolePermissions(value);
//       }
//     } else {
//       setFormData((prev) => ({ ...prev, permissions: [] }));
//     }
//   };

//   const togglePermission = (permissionId) => {
//     setFormData((prev) => {
//       const newPermissions = [...prev.permissions];
//       const index = newPermissions.indexOf(permissionId);

//       if (index >= 0) {
//         newPermissions.splice(index, 1);
//       } else {
//         newPermissions.push(permissionId);
//       }

//       return { ...prev, permissions: newPermissions };
//     });
//   };

//   const handleModuleAction = (actionType, moduleName = null) => {
//     setFormData((prev) => {
//       let newPermissions = [...prev.permissions];

//       const targetModules = moduleName ? [moduleName] : Object.keys(mainModules);

//       targetModules.forEach((targetModule) => {
//         if (!mainModules[targetModule]) return;

//         if (actionType === 'none') {

//           const modulePermissionIds = permissionsData.filter((p) => mainModules[targetModule].includes(p.module)).map((p) => p._id);

//           newPermissions = newPermissions.filter((id) => !modulePermissionIds.includes(id));
//         } else if (actionType === 'selectAll') {
//           // Add all permissions for this module
//           const modulePermissionIds = permissionsData.filter((p) => mainModules[targetModule].includes(p.module)).map((p) => p._id);

//           // Add only those not already present
//           modulePermissionIds.forEach((id) => {
//             if (!newPermissions.includes(id)) {
//               newPermissions.push(id);
//             }
//           });
//         } else if (actionType === 'viewOnly') {
//           // Add only READ permissions for this module
//           const moduleReadPermissionIds = permissionsData
//             .filter((p) => mainModules[targetModule].includes(p.module) && p.action === 'READ')
//             .map((p) => p._id);

//           // First remove all permissions for this module
//           const allModulePermissionIds = permissionsData.filter((p) => mainModules[targetModule].includes(p.module)).map((p) => p._id);

//           newPermissions = newPermissions.filter((id) => !allModulePermissionIds.includes(id));

//           // Then add only READ permissions
//           moduleReadPermissionIds.forEach((id) => {
//             if (!newPermissions.includes(id)) {
//               newPermissions.push(id);
//             }
//           });
//         }
//       });

//       return { ...prev, permissions: newPermissions };
//     });
//   };

//   const isPermissionEnabled = (permissionId) => {
//     return formData.permissions.includes(permissionId);
//   };

//   const getPermissionsForModule = (module) => {
//     return permissionsData.filter((p) => p.module === module);
//   };

//   const getFilteredMainModules = () => {
//     return Object.keys(mainModules).filter((mainModule) => {
//       if (!searchTerm) return true;

//       const mainModuleMatch = mainModule.toLowerCase().includes(searchTerm.toLowerCase());
//       const submoduleMatch = mainModules[mainModule].some((submodule) => submodule.toLowerCase().includes(searchTerm.toLowerCase()));

//       return mainModuleMatch || submoduleMatch;
//     });
//   };

//   const formatLabel = (text) => {
//     return text
//       .split('_')
//       .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
//       .join(' ');
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.name.trim()) newErrors.name = 'Name is required';
//     if (!formData.email.trim()) newErrors.email = 'Email is required';
//     if (!formData.mobile.trim()) newErrors.mobile = 'Mobile is required';
//     if (!formData.type) newErrors.type = 'Type is required';

//     if (formData.type === 'branch' && !formData.branch) {
//       newErrors.branch = 'Branch is required';
//     }

//     if (formData.type === 'subdealer' && !formData.subdealer) {
//       newErrors.subdealer = 'Subdealer is required';
//     }

//     if (!formData.roleId) newErrors.roleId = 'Role is required';

//     const selectedRole = roles.find((role) => role._id === formData.roleId);
//     if (selectedRole?.name === 'SALES_EXECUTIVE') {
//       if (formData.discount === '' || formData.discount === null) {
//         newErrors.discount = 'Discount is required for Sales Executive';
//       } else if (isNaN(Number(formData.discount))) {
//         newErrors.discount = 'Discount must be a number';
//       } else if (Number(formData.discount) < 0) {
//         newErrors.discount = 'Discount must be positive';
//       }
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateForm()) return;

//     const payload = {
//       name: formData.name,
//       email: formData.email,
//       mobile: formData.mobile,
//       ...(formData.type === 'branch' && { branch: formData.branch }),
//       ...(formData.type === 'subdealer' && { subdealer: formData.subdealer }),
//       roleId: formData.roleId,
//       ...(formData.discount !== '' && { discount: Number(formData.discount) }),
//       permissions: formData.permissions,
//       totalDeviationAmount: formData.totalDeviationAmount,
//       perTransactionDeviationLimit: formData.perTransactionDeviationLimit
//     };

//     try {
//       if (id) {
//         await axiosInstance.put(`/users/${id}`, payload);
//         await showFormSubmitToast('User updated successfully!', () => navigate('/users/users-list'));
//       } else {
//         await axiosInstance.post('/auth/register', payload);
//         await showFormSubmitToast('User added successfully!', () => navigate('/users/users-list'));
//       }
//     } catch (error) {
//       console.error('Error submitting form:', error);
//       showFormSubmitError(error);
//     }
//   };

//   const handleCancel = () => {
//     navigate('/users/users-list');
//   };

//   return (
//     <div>
//       <h4>{id ? 'Edit' : 'Add'} User</h4>
//       <div className="form-container">
//         <div className="page-header">
//           <form onSubmit={handleSubmit}>
//             <div className="form-note">
//               <span className="required">*</span> Field is mandatory
//             </div>

//             <div className="user-details">
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Name</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilUser} />
//                   </CInputGroupText>
//                   <CFormInput type="text" name="name" value={formData.name} onChange={handleChange} />
//                 </CInputGroup>
//                 {errors.name && <p className="error">{errors.name}</p>}
//               </div>

//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Email</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilEnvelopeClosed} />
//                   </CInputGroupText>
//                   <CFormInput type="email" name="email" value={formData.email} onChange={handleChange} />
//                 </CInputGroup>
//                 {errors.email && <p className="error">{errors.email}</p>}
//               </div>

//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Type</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilUser} />
//                   </CInputGroupText>
//                   <CFormSelect name="type" value={formData.type} onChange={handleChange}>
//                     <option value="">-Select-</option>
//                     <option value="branch">Employee</option>
//                     <option value="subdealer">Subdealer</option>
//                   </CFormSelect>
//                 </CInputGroup>
//                 {errors.type && <p className="error">{errors.type}</p>}
//               </div>

//               {formData.type === 'branch' && (
//                 <div className="input-box">
//                   <div className="details-container">
//                     <span className="details">Branch</span>
//                     <span className="required">*</span>
//                   </div>
//                   <CInputGroup>
//                     <CInputGroupText className="input-icon">
//                       <CIcon icon={cilLocationPin} />
//                     </CInputGroupText>
//                     <CFormSelect name="branch" value={formData.branch} onChange={handleChange}>
//                       <option value="">-Select-</option>
//                       {branches.map((branch) => (
//                         <option key={branch._id} value={branch._id}>
//                           {branch.name}
//                         </option>
//                       ))}
//                     </CFormSelect>
//                   </CInputGroup>
//                   {errors.branch && <p className="error">{errors.branch}</p>}
//                 </div>
//               )}

//               {formData.type === 'subdealer' && (
//                 <div className="input-box">
//                   <div className="details-container">
//                     <span className="details">Subdealer</span>
//                     <span className="required">*</span>
//                   </div>
//                   <CInputGroup>
//                     <CInputGroupText className="input-icon">
//                       <CIcon icon={cilLocationPin} />
//                     </CInputGroupText>
//                     <CFormSelect name="subdealer" value={formData.subdealer} onChange={handleChange}>
//                       <option value="">-Select-</option>
//                       {subdealers.map((subdealer) => (
//                         <option key={subdealer._id} value={subdealer._id}>
//                           {subdealer.name}
//                         </option>
//                       ))}
//                     </CFormSelect>
//                   </CInputGroup>
//                   {errors.subdealer && <p className="error">{errors.subdealer}</p>}
//                 </div>
//               )}

//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Role</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilUser} />
//                   </CInputGroupText>
//                   <CFormSelect name="roleId" value={formData.roleId} onChange={handleRoleChange}>
//                     <option value="">-Select-</option>
//                     {roles.map((role) => (
//                       <option key={role._id} value={role._id}>
//                         {role.name}
//                       </option>
//                     ))}
//                   </CFormSelect>
//                 </CInputGroup>
//                 {errors.roleId && <p className="error">{errors.roleId}</p>}
//               </div>

//               {roles.find((role) => role._id === formData.roleId)?.name === 'SALES_EXECUTIVE' && (
//                 <div className="input-box">
//                   <div className="details-container">
//                     <span className="details">Discount</span>
//                     <span className="required">*</span>
//                   </div>
//                   <CInputGroup>
//                     <CInputGroupText className="input-icon">
//                       <CIcon icon={cilDollar} />
//                     </CInputGroupText>
//                     <CFormInput type="number" name="discount" value={formData.discount} onChange={handleChange} min="0" />
//                   </CInputGroup>
//                   {errors.discount && <p className="error">{errors.discount}</p>}
//                 </div>
//               )}

//               {roles.find((role) => role._id === formData.roleId)?.name === 'MANAGER' && (
//                 <>
//                   <div className="input-box">
//                     <span className="details">Deviation Amount</span>
//                     <CInputGroup>
//                       <CInputGroupText className="input-icon">
//                         <CIcon icon={cilDollar} />
//                       </CInputGroupText>
//                       <CFormInput
//                         type="number"
//                         name="totalDeviationAmount"
//                         value={formData.totalDeviationAmount}
//                         onChange={handleChange}
//                         min="0"
//                       />
//                     </CInputGroup>
//                   </div>
//                   <div className="input-box">
//                     <span className="details">Per Transaction Deviation Limit</span>
//                     <CInputGroup>
//                       <CInputGroupText className="input-icon">
//                         <CIcon icon={cilDollar} />
//                       </CInputGroupText>
//                       <CFormInput
//                         type="number"
//                         name="perTransactionDeviationLimit"
//                         value={formData.perTransactionDeviationLimit}
//                         onChange={handleChange}
//                         min="0"
//                       />
//                     </CInputGroup>
//                   </div>
//                 </>
//               )}
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Mobile number</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilPhone} />
//                   </CInputGroupText>
//                   <CFormInput type="tel" name="mobile" value={formData.mobile} onChange={handleChange} />
//                 </CInputGroup>
//                 {errors.mobile && <p className="error">{errors.mobile}</p>}
//               </div>
//             </div>

//             {showPermissions && (
//               <div className="permissions-section mt-4">
//                 <h5>Permissions</h5>

//                 <div className="permissions-actions">
//                   <CInputGroup className="search-box">
//                     <CInputGroupText className="input-icon" style={{ height: '37px' }}>
//                       <CIcon icon={cilSearch} />
//                     </CInputGroupText>
//                     <CFormInput
//                       placeholder="Search modules or submodules..."
//                       value={searchTerm}
//                       onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                   </CInputGroup>

//                   <CButtonGroup>
//                     <CButton color="secondary" onClick={() => handleModuleAction('none')} variant="outline">
//                       None (All)
//                     </CButton>
//                     <CButton color="secondary" onClick={() => handleModuleAction('selectAll')} variant="outline">
//                       Select All (All)
//                     </CButton>
//                     <CButton color="secondary" onClick={() => handleModuleAction('viewOnly')} variant="outline">
//                       View Only (All)
//                     </CButton>
//                   </CButtonGroup>
//                 </div>

//                 {isLoadingPermissions ? (
//                   <div className="text-center py-4">
//                     <CSpinner color="primary" />
//                     <p>Loading permissions...</p>
//                   </div>
//                 ) : (
//                   <div className="permissions-table-container">
//                     <CAccordion activeItemKey={activeModule} onActiveItemChange={setActiveModule}>
//                       {getFilteredMainModules().map((mainModule) => (
//                         <CAccordionItem key={mainModule} itemKey={mainModule}>
//                           <CAccordionHeader>
//                             <div className="d-flex justify-content-between w-100 me-3">
//                               <h6 className="mb-0">{formatLabel(mainModule)}</h6>
//                               <span className="badge bg-primary rounded-pill">{mainModules[mainModule].length} submodules</span>
//                             </div>
//                           </CAccordionHeader>
//                           <CAccordionBody>
//                             <div className="module-actions mb-2">
//                               <CButtonGroup size="sm">
//                                 <CButton color="secondary" onClick={() => handleModuleAction('none', mainModule)} variant="outline">
//                                   None
//                                 </CButton>
//                                 <CButton color="secondary" onClick={() => handleModuleAction('selectAll', mainModule)} variant="outline">
//                                   Select All
//                                 </CButton>
//                                 <CButton color="secondary" onClick={() => handleModuleAction('viewOnly', mainModule)} variant="outline">
//                                   View Only
//                                 </CButton>
//                               </CButtonGroup>
//                             </div>
//                             <div className="table-responsive">
//                               <CTable bordered hover small className="permission-table">
//                                 <CTableHead color="light">
//                                   <CTableRow>
//                                     <CTableHeaderCell scope="col" className="sticky-module-header">
//                                       Submodule
//                                     </CTableHeaderCell>
//                                     {availableActions.map((action) => (
//                                       <CTableHeaderCell key={action} scope="col" className="text-center sticky-action-header">
//                                         {action.charAt(0).toUpperCase() + action.slice(1).toLowerCase()}
//                                       </CTableHeaderCell>
//                                     ))}
//                                   </CTableRow>
//                                 </CTableHead>
//                                 <CTableBody>
//                                   {mainModules[mainModule]
//                                     .filter(
//                                       (submodule) =>
//                                         !searchTerm ||
//                                         submodule.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                                         mainModule.toLowerCase().includes(searchTerm.toLowerCase())
//                                     )
//                                     .map((submodule) => {
//                                       const submodulePermissions = getPermissionsForModule(submodule);
//                                       return (
//                                         <CTableRow key={submodule}>
//                                           <CTableHeaderCell scope="row" className="sticky-module-cell">
//                                             {formatLabel(submodule)}
//                                           </CTableHeaderCell>
//                                           {availableActions.map((action) => {
//                                             const permission = submodulePermissions.find((p) => p.action === action);
//                                             return (
//                                               <CTableDataCell key={`${submodule}-${action}`} className="text-center">
//                                                 {permission ? (
//                                                   <CFormCheck
//                                                     type="checkbox"
//                                                     checked={isPermissionEnabled(permission._id)}
//                                                     onChange={() => togglePermission(permission._id)}
//                                                     aria-label={`${submodule}-${action}`}
//                                                     id={`${submodule}-${action}-${permission._id}`}
//                                                   />
//                                                 ) : (
//                                                   <span>-</span>
//                                                 )}
//                                               </CTableDataCell>
//                                             );
//                                           })}
//                                         </CTableRow>
//                                       );
//                                     })}
//                                 </CTableBody>
//                               </CTable>
//                             </div>
//                           </CAccordionBody>
//                         </CAccordionItem>
//                       ))}
//                     </CAccordion>
//                   </div>
//                 )}
//               </div>
//             )}
//             <div className="button-row mt-4">
//               <button type="submit" className="simple-button primary-button">
//                 Save
//               </button>
//               <button type="button" className="simple-button secondary-button" onClick={handleCancel}>
//                 Cancel
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AddUser;

import React, { useState, useEffect } from 'react';
import '../../css/form.css';
import '../../css/permission.css';
import {
  CInputGroup,
  CInputGroupText,
  CFormInput,
  CFormSelect,
  CButton,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CFormCheck,
  CButtonGroup,
  CAccordion,
  CAccordionItem,
  CAccordionHeader,
  CAccordionBody,
  CSpinner
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilDollar, cilEnvelopeClosed, cilLocationPin, cilPhone, cilUser, cilSearch } from '@coreui/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { showError, showFormSubmitError, showFormSubmitToast } from 'utils/sweetAlerts';
import axiosInstance from 'axiosInstance';
import { jwtDecode } from 'jwt-decode';

function AddUser() {
  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const hasBranch = !!storedUser.branch?._id;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    type: '',
    branch: hasBranch ? storedUser.branch?._id : '',
    subdealer: '',
    roleId: '',
    discount: '',
    totalDeviationAmount: '',
    perTransactionDeviationLimit: '',
    permissions: []
  });
  const [roles, setRoles] = useState([]);
  const [branches, setBranches] = useState([]);
  const [subdealers, setSubdealers] = useState([]);
  const [permissionsData, setPermissionsData] = useState([]);
  const [errors, setErrors] = useState({});
  const [showPermissions, setShowPermissions] = useState(false);
  const [isLoadingPermissions, setIsLoadingPermissions] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeModule, setActiveModule] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  const mainModules = {
    Masters: [
      'ACCESSORIES',
      'ACCESSORY_CATEGORY',
      'ATTACHMENTS',
      'BRANCH',
      'BROKER',
      'COLOR',
      'CSV',
      'DECLARATION',
      'EMPLOYEE',
      'FINANCE_PROVIDER',
      'HEADER',
      'INSURANCE',
      'INSURANCE_PROVIDER',
      'MODEL',
      'OFFER',
      'RTO',
      'SUBDEALERMODEL',
      'TERMS_CONDITION'
    ],
    Purchase: ['VEHICLE_INWARD', 'STOCK_TRANSFER'],
    Sales: ['BOOKING', 'FINANCE_LETTER', 'KYC'],
    Fund_Management: ['CASH_VOUCHER', 'CONTRA_VOUCHER', 'EXPENSE_ACCOUNT', 'WORKSHOP_RECEIPT'],
    Fund_Master: ['BANK', 'BANK_SUB_PAYMENT_MODE', 'CASH_LOCATION', 'EXPENSE_ACCOUNT'],
    Accessory_Billing: ['ACCESSORY_BILLING'],
    Account: ['LEDGER', 'BROKER_LEDGER'],
    Insurance: ['INSURANCE'],
    Rto: ['RTO_PROCESS'],
    Subdealer_Master: ['SUBDEALER', 'SUBDEALER_COMMISSION', 'SUBDEALERMODEL'],
    Subdealer_Accounts: ['SUBDEALER_ON_ACCOUNT', 'SUBDEALER_COMMISSION'],
    Quotation: ['CUSTOMER', 'QUOTATION'],
    User_Management: ['PERMISSION', 'ROLE', 'SUBDEALER', 'USER', 'USER_BUFFER', 'USER_STATUS']
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded && decoded.user_id) {
          setFormData((prevData) => ({
            ...prevData,
            created_by: decoded.user_id
          }));
        }
      } catch (error) {
        console.error('Invalid token:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (id) {
      fetchUser(id);
    }
    fetchRoles();
    fetchBranches();
    fetchSubdealers();
    fetchAllPermissions();
  }, [id]);

  const fetchUser = async (id) => {
    try {
      const res = await axiosInstance.get(`/users/${id}`);
      const userData = res.data.data;
      const normalizedData = {
        name: userData.name,
        email: userData.email,
        mobile: userData.mobile,
        type: userData.branchDetails ? 'branch' : 'subdealer',
        branch: userData.branchDetails?._id || '',
        subdealer: userData.subdealerDetails?._id || '',
        roleId: userData.roles[0]?._id || '',
        discount: userData.discount || '',
        permissions: userData.permissions?.map((p) => p.permission) || [],
        totalDeviationAmount: userData.totalDeviationAmount || '',
        perTransactionDeviationLimit: userData.perTransactionDeviationLimit || ''
      };
      setFormData(normalizedData);
      if (normalizedData.roleId) {
        setShowPermissions(true);
      }
    } catch (error) {
      console.error('Error fetching users', error);
    }
  };

  // const fetchRoles = async () => {
  //   try {
  //     const response = await axiosInstance.get('/roles');
  //     setRoles(response.data.data || []);
  //   } catch (error) {
  //     console.error('Error fetching roles:', error);
  //     showFormSubmitError(error);
  //   }
  // };

  const fetchRoles = async () => {
    try {
      const response = await axiosInstance.get('/roles');
      const allRoles = response.data.data || [];
      const filteredRoles = allRoles.filter((role) => role.name?.toUpperCase() !== 'SUPERADMIN');

      setRoles(filteredRoles);
    } catch (error) {
      console.error('Error fetching roles:', error);
      showFormSubmitError(error);
    }
  };

  const fetchBranches = async () => {
    try {
      const response = await axiosInstance.get('/branches');
      setBranches(response.data.data || []);
    } catch (error) {
      console.error('Error fetching branches:', error);
      showError(error);
    }
  };

  const fetchSubdealers = async () => {
    try {
      const response = await axiosInstance.get('/subdealers');
      setSubdealers(response.data.data.subdealers || []);
    } catch (error) {
      console.error('Error fetching subdealers:', error);
      showError(error);
    }
  };

  const fetchAllPermissions = async () => {
    try {
      const res = await axiosInstance.get('/permissions');
      setPermissionsData(res.data.data);
    } catch (error) {
      console.error('Error fetching permissions:', error);
    }
  };

  const fetchRolePermissions = async (roleId) => {
    setIsLoadingPermissions(true);
    try {
      const res = await axiosInstance.get(`/roles/${roleId}`);
      const rolePermissions = res.data.data.permissions || [];
      setFormData((prev) => ({
        ...prev,
        permissions: [...new Set([...prev.permissions, ...rolePermissions.map((p) => p._id)])]
      }));
    } catch (error) {
      console.error('Error fetching role permissions:', error);
    } finally {
      setIsLoadingPermissions(false);
    }
  };

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
    setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));

    if (name === 'type') {
      setFormData((prev) => ({
        ...prev,
        branch: '',
        subdealer: ''
      }));
    }

    if (name === 'roleId') {
      setShowPermissions(true);
      if (value) {
        await fetchRolePermissions(value);
      } else {
        setFormData((prev) => ({ ...prev, permissions: [] }));
      }
    }
  };

  const handleRoleChange = async (e) => {
    const { value } = e.target;
    setFormData((prev) => ({ ...prev, roleId: value }));
    setErrors((prev) => ({ ...prev, roleId: '' }));

    if (value) {
      setShowPermissions(true);
      if (!id) {
        await fetchRolePermissions(value);
      }
    } else {
      setFormData((prev) => ({ ...prev, permissions: [] }));
    }
  };

  const togglePermission = (permissionId) => {
    setFormData((prev) => {
      const newPermissions = [...prev.permissions];
      const index = newPermissions.indexOf(permissionId);

      if (index >= 0) {
        newPermissions.splice(index, 1);
      } else {
        newPermissions.push(permissionId);
      }

      return { ...prev, permissions: newPermissions };
    });
  };

  const handleModuleAction = (actionType, moduleName = null) => {
    setFormData((prev) => {
      let newPermissions = [...prev.permissions];

      const targetModules = moduleName ? [moduleName] : Object.keys(mainModules);

      targetModules.forEach((targetModule) => {
        if (!mainModules[targetModule]) return;

        if (actionType === 'none') {
          const modulePermissionIds = permissionsData.filter((p) => mainModules[targetModule].includes(p.module)).map((p) => p._id);
          newPermissions = newPermissions.filter((id) => !modulePermissionIds.includes(id));
        } else if (actionType === 'selectAll') {
          const modulePermissionIds = permissionsData.filter((p) => mainModules[targetModule].includes(p.module)).map((p) => p._id);
          modulePermissionIds.forEach((id) => {
            if (!newPermissions.includes(id)) {
              newPermissions.push(id);
            }
          });
        } else if (actionType === 'viewOnly') {
          const moduleReadPermissionIds = permissionsData
            .filter((p) => mainModules[targetModule].includes(p.module) && p.action === 'READ')
            .map((p) => p._id);
          const allModulePermissionIds = permissionsData.filter((p) => mainModules[targetModule].includes(p.module)).map((p) => p._id);

          newPermissions = newPermissions.filter((id) => !allModulePermissionIds.includes(id));

          moduleReadPermissionIds.forEach((id) => {
            if (!newPermissions.includes(id)) {
              newPermissions.push(id);
            }
          });
        }
      });

      return { ...prev, permissions: newPermissions };
    });
  };

  const isPermissionEnabled = (permissionId) => {
    return formData.permissions.includes(permissionId);
  };

  const getPermissionsForModule = (module) => {
    return permissionsData.filter((p) => p.module === module);
  };

  // Get available actions for a specific main module
  const getAvailableActionsForMainModule = (mainModule) => {
    const allActions = new Set();

    mainModules[mainModule].forEach((submodule) => {
      const submodulePermissions = getPermissionsForModule(submodule);
      submodulePermissions.forEach((permission) => {
        allActions.add(permission.action);
      });
    });

    return Array.from(allActions).sort();
  };

  const getFilteredMainModules = () => {
    return Object.keys(mainModules).filter((mainModule) => {
      if (!searchTerm) return true;

      const mainModuleMatch = mainModule.toLowerCase().includes(searchTerm.toLowerCase());
      const submoduleMatch = mainModules[mainModule].some((submodule) => submodule.toLowerCase().includes(searchTerm.toLowerCase()));

      return mainModuleMatch || submoduleMatch;
    });
  };

  const formatLabel = (text) => {
    return text
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.mobile.trim()) newErrors.mobile = 'Mobile is required';
    if (!formData.type) newErrors.type = 'Type is required';

    if (formData.type === 'branch' && !formData.branch) {
      newErrors.branch = 'Branch is required';
    }

    if (formData.type === 'subdealer' && !formData.subdealer) {
      newErrors.subdealer = 'Subdealer is required';
    }

    if (!formData.roleId) newErrors.roleId = 'Role is required';

    const selectedRole = roles.find((role) => role._id === formData.roleId);
    if (selectedRole?.name === 'SALES_EXECUTIVE') {
      if (formData.discount === '' || formData.discount === null) {
        newErrors.discount = 'Discount is required for Sales Executive';
      } else if (isNaN(Number(formData.discount))) {
        newErrors.discount = 'Discount must be a number';
      } else if (Number(formData.discount) < 0) {
        newErrors.discount = 'Discount must be positive';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const payload = {
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      ...(formData.type === 'branch' && { branch: formData.branch }),
      ...(formData.type === 'subdealer' && { subdealer: formData.subdealer }),
      roleId: formData.roleId,
      ...(formData.discount !== '' && { discount: Number(formData.discount) }),
      permissions: formData.permissions,
      totalDeviationAmount: formData.totalDeviationAmount,
      perTransactionDeviationLimit: formData.perTransactionDeviationLimit
    };

    try {
      if (id) {
        await axiosInstance.put(`/users/${id}`, payload);
        await showFormSubmitToast('User updated successfully!', () => navigate('/users/users-list'));
      } else {
        await axiosInstance.post('/auth/register', payload);
        await showFormSubmitToast('User added successfully!', () => navigate('/users/users-list'));
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      showFormSubmitError(error);
    }
  };

  const handleCancel = () => {
    navigate('/users/users-list');
  };

  return (
    <div>
      <h4>{id ? 'Edit' : 'Add'} User</h4>
      <div className="form-container">
        <div className="page-header">
          <form onSubmit={handleSubmit}>
            <div className="form-note">
              <span className="required">*</span> Field is mandatory
            </div>

            <div className="user-details">
              <div className="input-box">
                <div className="details-container">
                  <span className="details">Name</span>
                  <span className="required">*</span>
                </div>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilUser} />
                  </CInputGroupText>
                  <CFormInput type="text" name="name" value={formData.name} onChange={handleChange} />
                </CInputGroup>
                {errors.name && <p className="error">{errors.name}</p>}
              </div>

              <div className="input-box">
                <div className="details-container">
                  <span className="details">Email</span>
                  <span className="required">*</span>
                </div>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilEnvelopeClosed} />
                  </CInputGroupText>
                  <CFormInput type="email" name="email" value={formData.email} onChange={handleChange} />
                </CInputGroup>
                {errors.email && <p className="error">{errors.email}</p>}
              </div>

              <div className="input-box">
                <div className="details-container">
                  <span className="details">Type</span>
                  <span className="required">*</span>
                </div>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilUser} />
                  </CInputGroupText>
                  <CFormSelect name="type" value={formData.type} onChange={handleChange}>
                    <option value="">-Select-</option>
                    <option value="branch">Employee</option>
                    <option value="subdealer">Subdealer</option>
                  </CFormSelect>
                </CInputGroup>
                {errors.type && <p className="error">{errors.type}</p>}
              </div>

              {formData.type === 'branch' && (
                <div className="input-box">
                  <div className="details-container">
                    <span className="details">Branch</span>
                    <span className="required">*</span>
                  </div>
                  <CInputGroup>
                    <CInputGroupText className="input-icon">
                      <CIcon icon={cilLocationPin} />
                    </CInputGroupText>
                    <CFormSelect name="branch" value={formData.branch} onChange={handleChange}>
                      <option value="">-Select-</option>
                      {branches.map((branch) => (
                        <option key={branch._id} value={branch._id}>
                          {branch.name}
                        </option>
                      ))}
                    </CFormSelect>
                  </CInputGroup>
                  {errors.branch && <p className="error">{errors.branch}</p>}
                </div>
              )}

              {formData.type === 'subdealer' && (
                <div className="input-box">
                  <div className="details-container">
                    <span className="details">Subdealer</span>
                    <span className="required">*</span>
                  </div>
                  <CInputGroup>
                    <CInputGroupText className="input-icon">
                      <CIcon icon={cilLocationPin} />
                    </CInputGroupText>
                    <CFormSelect name="subdealer" value={formData.subdealer} onChange={handleChange}>
                      <option value="">-Select-</option>
                      {subdealers.map((subdealer) => (
                        <option key={subdealer._id} value={subdealer._id}>
                          {subdealer.name}
                        </option>
                      ))}
                    </CFormSelect>
                  </CInputGroup>
                  {errors.subdealer && <p className="error">{errors.subdealer}</p>}
                </div>
              )}

              <div className="input-box">
                <div className="details-container">
                  <span className="details">Role</span>
                  <span className="required">*</span>
                </div>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilUser} />
                  </CInputGroupText>
                  <CFormSelect name="roleId" value={formData.roleId} onChange={handleRoleChange}>
                    <option value="">-Select-</option>
                    {roles.map((role) => (
                      <option key={role._id} value={role._id}>
                        {role.name}
                      </option>
                    ))}
                  </CFormSelect>
                </CInputGroup>
                {errors.roleId && <p className="error">{errors.roleId}</p>}
              </div>

              {roles.find((role) => role._id === formData.roleId)?.name === 'SALES_EXECUTIVE' && (
                <div className="input-box">
                  <div className="details-container">
                    <span className="details">Discount</span>
                    <span className="required">*</span>
                  </div>
                  <CInputGroup>
                    <CInputGroupText className="input-icon">
                      <CIcon icon={cilDollar} />
                    </CInputGroupText>
                    <CFormInput type="number" name="discount" value={formData.discount} onChange={handleChange} min="0" />
                  </CInputGroup>
                  {errors.discount && <p className="error">{errors.discount}</p>}
                </div>
              )}

              {roles.find((role) => role._id === formData.roleId)?.name === 'MANAGER' && (
                <>
                  <div className="input-box">
                    <span className="details">Deviation Amount</span>
                    <CInputGroup>
                      <CInputGroupText className="input-icon">
                        <CIcon icon={cilDollar} />
                      </CInputGroupText>
                      <CFormInput
                        type="number"
                        name="totalDeviationAmount"
                        value={formData.totalDeviationAmount}
                        onChange={handleChange}
                        min="0"
                      />
                    </CInputGroup>
                  </div>
                  <div className="input-box">
                    <span className="details">Per Transaction Deviation Limit</span>
                    <CInputGroup>
                      <CInputGroupText className="input-icon">
                        <CIcon icon={cilDollar} />
                      </CInputGroupText>
                      <CFormInput
                        type="number"
                        name="perTransactionDeviationLimit"
                        value={formData.perTransactionDeviationLimit}
                        onChange={handleChange}
                        min="0"
                      />
                    </CInputGroup>
                  </div>
                </>
              )}
              <div className="input-box">
                <div className="details-container">
                  <span className="details">Mobile number</span>
                  <span className="required">*</span>
                </div>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilPhone} />
                  </CInputGroupText>
                  <CFormInput type="tel" name="mobile" value={formData.mobile} onChange={handleChange} />
                </CInputGroup>
                {errors.mobile && <p className="error">{errors.mobile}</p>}
              </div>
            </div>

            {showPermissions && (
              <div className="permissions-section mt-4">
                <h5>Permissions</h5>

                <div className="permissions-actions">
                  <CInputGroup className="search-box">
                    <CInputGroupText className="input-icon" style={{ height: '37px' }}>
                      <CIcon icon={cilSearch} />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="Search modules or submodules..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </CInputGroup>

                  <CButtonGroup>
                    <CButton color="secondary" onClick={() => handleModuleAction('none')} variant="outline">
                      None (All)
                    </CButton>
                    <CButton color="secondary" onClick={() => handleModuleAction('selectAll')} variant="outline">
                      Select All (All)
                    </CButton>
                    <CButton color="secondary" onClick={() => handleModuleAction('viewOnly')} variant="outline">
                      View Only (All)
                    </CButton>
                  </CButtonGroup>
                </div>

                {isLoadingPermissions ? (
                  <div className="text-center py-4">
                    <CSpinner color="primary" />
                    <p>Loading permissions...</p>
                  </div>
                ) : (
                  <div className="permissions-table-container">
                    <CAccordion activeItemKey={activeModule} onActiveItemChange={setActiveModule}>
                      {getFilteredMainModules().map((mainModule) => {
                        const availableActionsForModule = getAvailableActionsForMainModule(mainModule);

                        return (
                          <CAccordionItem key={mainModule} itemKey={mainModule}>
                            <CAccordionHeader>
                              <div className="d-flex justify-content-between w-100 me-3">
                                <h6 className="mb-0">{formatLabel(mainModule)}</h6>
                                <span className="badge bg-primary rounded-pill">{mainModules[mainModule].length} submodules</span>
                              </div>
                            </CAccordionHeader>
                            <CAccordionBody>
                              <div className="module-actions mb-2">
                                <CButtonGroup size="sm">
                                  <CButton color="secondary" onClick={() => handleModuleAction('none', mainModule)} variant="outline">
                                    None
                                  </CButton>
                                  <CButton color="secondary" onClick={() => handleModuleAction('selectAll', mainModule)} variant="outline">
                                    Select All
                                  </CButton>
                                  <CButton color="secondary" onClick={() => handleModuleAction('viewOnly', mainModule)} variant="outline">
                                    View Only
                                  </CButton>
                                </CButtonGroup>
                              </div>
                              <div className="table-responsive">
                                <CTable bordered hover small className="permission-table">
                                  <CTableHead color="light">
                                    <CTableRow>
                                      <CTableHeaderCell scope="col" className="sticky-module-header">
                                        Submodule
                                      </CTableHeaderCell>
                                      {availableActionsForModule.map((action) => (
                                        <CTableHeaderCell key={action} scope="col" className="text-center sticky-action-header">
                                          {action.charAt(0).toUpperCase() + action.slice(1).toLowerCase()}
                                        </CTableHeaderCell>
                                      ))}
                                    </CTableRow>
                                  </CTableHead>
                                  <CTableBody>
                                    {mainModules[mainModule]
                                      .filter(
                                        (submodule) =>
                                          !searchTerm ||
                                          submodule.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                          mainModule.toLowerCase().includes(searchTerm.toLowerCase())
                                      )
                                      .map((submodule) => {
                                        const submodulePermissions = getPermissionsForModule(submodule);
                                        return (
                                          <CTableRow key={submodule}>
                                            <CTableHeaderCell scope="row" className="sticky-module-cell">
                                              {formatLabel(submodule)}
                                            </CTableHeaderCell>
                                            {availableActionsForModule.map((action) => {
                                              const permission = submodulePermissions.find((p) => p.action === action);
                                              return (
                                                <CTableDataCell key={`${submodule}-${action}`} className="text-center">
                                                  {permission ? (
                                                    <CFormCheck
                                                      type="checkbox"
                                                      checked={isPermissionEnabled(permission._id)}
                                                      onChange={() => togglePermission(permission._id)}
                                                      aria-label={`${submodule}-${action}`}
                                                      id={`${submodule}-${action}-${permission._id}`}
                                                    />
                                                  ) : (
                                                    <span>-</span>
                                                  )}
                                                </CTableDataCell>
                                              );
                                            })}
                                          </CTableRow>
                                        );
                                      })}
                                  </CTableBody>
                                </CTable>
                              </div>
                            </CAccordionBody>
                          </CAccordionItem>
                        );
                      })}
                    </CAccordion>
                  </div>
                )}
              </div>
            )}
            <div className="button-row mt-4">
              <button type="submit" className="simple-button primary-button">
                Save
              </button>
              <button type="button" className="simple-button secondary-button" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddUser;
