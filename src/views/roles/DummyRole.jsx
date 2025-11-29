// import React, { useEffect, useState, useMemo } from 'react';
// import '../../css/form.css';
// import {
//   CInputGroup,
//   CInputGroupText,
//   CFormInput,
//   CButton,
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CFormCheck,
//   CButtonGroup,
//   CCol,
//   CRow,
//   CFormSwitch
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilListRich, cilUser } from '@coreui/icons';

// import { useNavigate, useParams } from 'react-router-dom';
// import { showFormSubmitError, showFormSubmitToast } from 'utils/sweetAlerts';
// import axiosInstance from 'axiosInstance';
// import FormButtons from 'utils/FormButtons';

// function CreateRole() {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [permissionsData, setPermissionsData] = useState([]);
//   const [groupedPermissions, setGroupedPermissions] = useState({});
//   const [availableActions, setAvailableActions] = useState([]);

//   const initialPermissions = useMemo(() => {
//     return Object.keys(groupedPermissions).map((module) => ({
//       module,
//       actions: []
//     }));
//   }, [groupedPermissions]);

//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     is_active: true,
//     permissions: []
//   });

//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     fetchPermissions();
//     if (id) fetchRole(id);
//   }, [id]);
//   const fetchPermissions = async () => {
//     try {
//       const res = await axiosInstance.get('/permissions');
//       setPermissionsData(res.data.data);
//       const grouped = res.data.data.reduce((acc, permission) => {
//         const module = permission.module;
//         if (!acc[module]) {
//           acc[module] = [];
//         }
//         acc[module].push({
//           action: permission.action,
//           id: permission._id
//         });
//         return acc;
//       }, {});

//       setGroupedPermissions(grouped);

//       const actions = [...new Set(res.data.data.map((p) => p.action))];
//       setAvailableActions(actions);
//     } catch (error) {
//       console.error('Error fetching permissions:', error);
//     }
//   };

//   const fetchRole = async (roleId) => {
//     try {
//       const res = await axiosInstance.get(`/roles/${roleId}`);
//       const serverPerms = res.data.data.permissions ?? [];
//       if (permissionsData.length === 0) {
//         await fetchPermissions();
//       }
//       const selectedPermissionIds = serverPerms.map((perm) => {
//         if (typeof perm === 'object' && perm._id) {
//           return perm._id;
//         }
//         return perm;
//       });

//       setFormData({
//         ...res.data.data,
//         permissions: selectedPermissionIds
//       });
//     } catch (error) {
//       console.error('Error fetching role:', error);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     setErrors((prev) => ({ ...prev, [name]: '' }));
//   };

//   const toggleAction = (module, action) => {
//     setFormData((prev) => {
//       const permission = permissionsData.find((p) => p.module === module && p.action === action);
//       let newPermissions = [...prev.permissions];

//       if (permission) {
//         const permIndex = newPermissions.findIndex((p) => p === permission._id);
//         if (permIndex >= 0) {
//           newPermissions.splice(permIndex, 1);
//         } else {
//           newPermissions.push(permission._id);
//         }
//       }

//       return { ...prev, permissions: newPermissions };
//     });
//   };

//   const handleGlobalAction = (actionType) => {
//     setFormData((prev) => {
//       let newPermissions = [];

//       if (actionType === 'none') {
//         return { ...prev, permissions: [] };
//       }

//       if (actionType === 'selectAll') {
//         permissionsData.forEach((permission) => {
//           newPermissions.push(permission._id);
//         });
//       }

//       if (actionType === 'viewOnly') {
//         permissionsData.forEach((permission) => {
//           if (permission.action === 'READ') {
//             newPermissions.push(permission._id);
//           }
//         });
//       }

//       return { ...prev, permissions: newPermissions };
//     });
//   };

//   const validate = () => {
//     const { name, permissions } = formData;
//     const errs = {};

//     if (!name.trim()) errs.name = 'Role name is required';
//     if (permissions.length === 0) errs.permissions = 'Please grant at least one permission';

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     const payload = {
//       ...formData
//     };

//     try {
//       if (id) {
//         await axiosInstance.put(`/roles/${id}`, payload);
//         await showFormSubmitToast('Role updated successfully!', () => navigate('/roles/all-role'));
//       } else {
//         await axiosInstance.post('/roles', payload);
//         await showFormSubmitToast('Role created successfully!', () => navigate('/roles/all-role'));
//       }
//     } catch (error) {
//       console.error('Role save error:', error);
//       showFormSubmitError(error);
//     }
//   };

//   const handleCancel = () => navigate('/roles/all-role');
//   const isPermissionEnabled = (module, action) => {
//     const permission = permissionsData.find((p) => p.module === module && p.action === action);

//     if (permission && formData.permissions.includes(permission._id)) {
//       return true;
//     }

//     return formData.permissions.includes(`${module}.${action}`);
//   };

//   return (
//     <div>
//       <h4>{id ? 'Edit' : 'Add'} Role</h4>

//       <div className="form-container">
//         <div className="page-header">
//           <form onSubmit={handleSubmit}>
//             <div className="form-note">
//               <span className="required">*</span> Field is mandatory
//             </div>

//             {/* ------------ Details block ------------- */}
//             <div className="user-details">
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Role Name</span>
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

//               {/* Description */}
//               <div className="input-box">
//                 <span className="details">Description</span>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilListRich} />
//                   </CInputGroupText>
//                   <CFormInput type="text" name="description" value={formData.description} onChange={handleChange} />
//                 </CInputGroup>
//               </div>

//               {/* <div className="input-box">
//                 <span className="details">Active Status</span>
//                 <CFormSwitch label={isActive ? 'Active' : 'Inactive'} checked={isActive} onChange={toggleActive} />
//               </div> */}
//             </div>

//             {/* ------------ Permissions table ------------- */}
//             <div className="permissions-container">
//               <CRow className="mb-3 align-items-center">
//                 <CCol>
//                   <h6 className="mb-0">Permissions</h6>
//                 </CCol>
//                 <CCol className="text-end">
//                   <CButtonGroup>
//                     <CButton color="secondary" onClick={() => handleGlobalAction('none')} variant="outline">
//                       None
//                     </CButton>
//                     <CButton color="secondary" onClick={() => handleGlobalAction('selectAll')} variant="outline">
//                       Select All
//                     </CButton>
//                     <CButton color="secondary" onClick={() => handleGlobalAction('viewOnly')} variant="outline">
//                       View Only
//                     </CButton>
//                   </CButtonGroup>
//                 </CCol>
//               </CRow>

//               <CTable bordered responsive hover small className="permission-table">
//                 <CTableHead color="light">
//                   <CTableRow>
//                     <CTableHeaderCell scope="col">Module</CTableHeaderCell>
//                     {availableActions.map((action) => (
//                       <CTableHeaderCell key={action} scope="col" className="text-center">
//                         {action.charAt(0).toUpperCase() + action.slice(1).toLowerCase()}
//                       </CTableHeaderCell>
//                     ))}
//                   </CTableRow>
//                 </CTableHead>

//                 <CTableBody>
//                   {Object.entries(groupedPermissions).map(([module, actions]) => (
//                     <CTableRow key={module}>
//                       <CTableHeaderCell scope="row">{module}</CTableHeaderCell>
//                       {availableActions.map((action) => (
//                         <CTableDataCell key={`${module}-${action}`} className="text-center">
//                           {actions.some((a) => a.action === action) ? (
//                             <CFormCheck
//                               type="checkbox"
//                               checked={isPermissionEnabled(module, action)}
//                               onChange={() => toggleAction(module, action)}
//                               aria-label={`${module}-${action}`}
//                             />
//                           ) : (
//                             <span>-</span>
//                           )}
//                         </CTableDataCell>
//                       ))}
//                     </CTableRow>
//                   ))}
//                 </CTableBody>
//               </CTable>

//               {errors.permissions && (
//                 <p className="error" style={{ color: 'red' }}>
//                   {errors.permissions}
//                 </p>
//               )}
//             </div>

//             {/* ------------ Buttons ------------- */}
//             <FormButtons onCancel={handleCancel} />
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CreateRole;

/***********************************  Update UI *********************************** */

// import React, { useState, useEffect } from 'react';
// import {
//   CInputGroup,
//   CInputGroupText,
//   CFormInput,
//   CButton,
//   CFormCheck,
//   CButtonGroup,
//   CCol,
//   CRow,
//   CFormSwitch,
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CSpinner,
//   CAlert
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilListRich, cilUser, cilSearch } from '@coreui/icons';
// import axiosInstance from 'axiosInstance';
// import '../../css/form.css';
// const CreateRoleWithHierarchy = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     is_active: true,
//     permissions: []
//   });

//   const [permissionsData, setPermissionsData] = useState([]);
//   const [groupedPermissions, setGroupedPermissions] = useState({});
//   const [availableActions, setAvailableActions] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [expandedModules, setExpandedModules] = useState({});

//   const mainModules = {
//     Masters: ['ACCESSORY', 'ACCESSORY_CATEGORY', 'ATTACHMENTS', 'BRANCH', 'BROKER', 'COLOR', 'CSV', 'DECLARATION', 'EMPLOYEE'],
//     Purchase: ['STOCK_TRANSFER', 'VEHICLE_INWARD'],
//     Sales: ['BOOKING'],
//     Fund_Management: ['CASH_VOUCHER', 'CONTRA_VOUCHER', 'EXPENSE_ACCOUNT', 'FINANCER'],
//     Fund_Master: ['BANK', 'BANK_SUB_PAYMENT_MODE', 'CASH_LOCATION'],
//     Account: ['BROKER_LEDGER', 'RTO_PROCESS'],
//     Subdealer_Accounts: ['COMMISSION_PAYMENT']
//   };

//   useEffect(() => {
//     fetchPermissions();
//   }, []);

//   const fetchPermissions = async () => {
//     try {
//       setLoading(true);
//       const res = await axiosInstance.get('/permissions');
//       setPermissionsData(res.data.data);

//       // Extract available actions
//       const actions = [...new Set(res.data.data.map((p) => p.action))];
//       setAvailableActions(actions);

//       setLoading(false);
//     } catch (err) {
//       console.error('Error fetching permissions:', err);
//       setError('Failed to fetch permissions. Please try again.');
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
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

//   const toggleModule = (module) => {
//     setExpandedModules((prev) => ({
//       ...prev,
//       [module]: !prev[module]
//     }));
//   };

//   const handleGlobalAction = (actionType) => {
//     setFormData((prev) => {
//       let newPermissions = [];

//       if (actionType === 'selectAll') {
//         newPermissions = permissionsData.map((p) => p._id);
//       } else if (actionType === 'viewOnly') {
//         newPermissions = permissionsData.filter((p) => p.action === 'READ').map((p) => p._id);
//       }

//       return { ...prev, permissions: newPermissions };
//     });
//   };

//   const formatLabel = (text) => {
//     return text
//       .split('_')
//       .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
//       .join(' ');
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

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" size="lg" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container my-4">
//         <CAlert color="danger">{error}</CAlert>
//         <CButton color="primary" onClick={fetchPermissions}>
//           Retry
//         </CButton>
//       </div>
//     );
//   }

//   return (
//     <div className="container my-4">
//       {/* <div className="header-container bg-primary text-white p-4 rounded mb-4">
//         <h2>Role Management</h2>
//         <p className="mb-0">Create and manage roles with specific permissions for different modules</p>
//       </div> */}
//       <h4>Role Management</h4>
//       <div className="form-container bg-white rounded shadow-sm p-4">
//         <div className="form-note mb-3">
//           <span className="text-danger">*</span> Indicates required fields
//         </div>

//         <div className="row">
//           <div className="col-md-4">
//             <div className="mb-3">
//               <div className="details-container d-flex align-items-center mb-1">
//                 <label className="form-label fw-bold">Role Name</label>
//                 <span className="text-danger">*</span>
//               </div>
//               <CInputGroup>
//                 <CInputGroupText className="input-icon">
//                   <CIcon icon={cilUser} />
//                 </CInputGroupText>
//                 <CFormInput type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter role name" />
//               </CInputGroup>
//             </div>
//           </div>
//           <div className="col-md-4">
//             <div className="mb-3">
//               <label className="form-label fw-bold">Description</label>
//               <CInputGroup>
//                 <CInputGroupText className="input-icon">
//                   <CIcon icon={cilListRich} />
//                 </CInputGroupText>
//                 <CFormInput
//                   type="text"
//                   name="description"
//                   value={formData.description}
//                   onChange={handleChange}
//                   placeholder="Enter role description"
//                 />
//               </CInputGroup>
//             </div>
//           </div>
//           <div className="col-md-4">
//             <div className="mb-4">
//               <CFormSwitch
//                 label="Active Role"
//                 checked={formData.is_active}
//                 onChange={() => setFormData((prev) => ({ ...prev, is_active: !prev.is_active }))}
//               />
//             </div>
//           </div>
//         </div>

//         <hr />

//         <h5 className="mb-3 permission-subtitle">Module Permissions</h5>

//         <CRow className="mb-3 align-items-center">
//           <CCol>
//             <CInputGroup className="search-box">
//               <CInputGroupText className="input-icon">
//                 <CIcon icon={cilSearch} />
//               </CInputGroupText>
//               <CFormInput
//                 placeholder="Search modules or submodules..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </CInputGroup>
//           </CCol>
//           <CCol className="text-end">
//             <CButtonGroup>
//               <CButton color="secondary" onClick={() => setFormData((prev) => ({ ...prev, permissions: [] }))} variant="outline">
//                 None
//               </CButton>
//               <CButton color="secondary" onClick={() => handleGlobalAction('selectAll')} variant="outline">
//                 Select All
//               </CButton>
//               <CButton color="secondary" onClick={() => handleGlobalAction('viewOnly')} variant="outline">
//                 View Only
//               </CButton>
//             </CButtonGroup>
//           </CCol>
//         </CRow>

//         <div className="permissions-table-container">
//           <CAccordion>
//             {getFilteredMainModules().map((mainModule) => (
//               <CAccordionItem key={mainModule}>
//                 <CAccordionHeader onClick={() => toggleModule(mainModule)}>
//                   <div className="d-flex justify-content-between w-100 me-3">
//                     <h6 className="mb-0">{formatLabel(mainModule)}</h6>
//                     <span className="badge bg-primary rounded-pill">{mainModules[mainModule].length} submodules</span>
//                   </div>
//                 </CAccordionHeader>
//                 <CAccordionBody>
//                   <CTable bordered responsive hover small className="permission-table">
//                     <CTableHead color="light">
//                       <CTableRow>
//                         <CTableHeaderCell scope="col">Submodule</CTableHeaderCell>
//                         {availableActions.map((action) => (
//                           <CTableHeaderCell key={action} scope="col" className="text-center">
//                             {action.charAt(0).toUpperCase() + action.slice(1).toLowerCase()}
//                           </CTableHeaderCell>
//                         ))}
//                       </CTableRow>
//                     </CTableHead>
//                     <CTableBody>
//                       {mainModules[mainModule]
//                         .filter(
//                           (submodule) =>
//                             !searchTerm ||
//                             submodule.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                             mainModule.toLowerCase().includes(searchTerm.toLowerCase())
//                         )
//                         .map((submodule) => {
//                           const submodulePermissions = getPermissionsForModule(submodule);
//                           return (
//                             <CTableRow key={submodule}>
//                               <CTableHeaderCell scope="row">{formatLabel(submodule)}</CTableHeaderCell>
//                               {availableActions.map((action) => {
//                                 const permission = submodulePermissions.find((p) => p.action === action);
//                                 return (
//                                   <CTableDataCell key={`${submodule}-${action}`} className="text-center">
//                                     {permission ? (
//                                       <CFormCheck
//                                         type="checkbox"
//                                         checked={isPermissionEnabled(permission._id)}
//                                         onChange={() => togglePermission(permission._id)}
//                                         aria-label={`${submodule}-${action}`}
//                                       />
//                                     ) : (
//                                       <span>-</span>
//                                     )}
//                                   </CTableDataCell>
//                                 );
//                               })}
//                             </CTableRow>
//                           );
//                         })}
//                     </CTableBody>
//                   </CTable>
//                 </CAccordionBody>
//               </CAccordionItem>
//             ))}
//           </CAccordion>
//         </div>

//         <div className="action-buttons d-flex gap-2 mt-4 pt-3 border-top">
//           <CButton color="primary">
//             <CIcon icon={cilUser} style={{ height: '20px' }} />
//             Save Role
//           </CButton>
//           <CButton color="secondary" variant="outline">
//             Cancel
//           </CButton>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreateRoleWithHierarchy;

/******************************************************/

import React, { useState, useEffect, useMemo } from 'react';
import {
  CInputGroup,
  CInputGroupText,
  CFormInput,
  CButton,
  CFormCheck,
  CButtonGroup,
  CCol,
  CRow,
  CFormSwitch,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CAccordion,
  CAccordionItem,
  CAccordionHeader,
  CAccordionBody,
  CSpinner,
  CAlert
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilListRich, cilUser, cilSearch } from '@coreui/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { showFormSubmitError, showFormSubmitToast } from 'utils/sweetAlerts';
import axiosInstance from 'axiosInstance';
import FormButtons from 'utils/FormButtons';
import '../../css/form.css';

const CreateRoleWithHierarchy = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    is_active: true,
    permissions: []
  });

  const [permissionsData, setPermissionsData] = useState([]);
  const [availableActions, setAvailableActions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedModules, setExpandedModules] = useState({});
  const [errors, setErrors] = useState({});

  const mainModules = {
    Masters: [
      'ACCESSORY',
      'ACCESSORY_CATEGORY',
      'ATTACHMENTS',
      'BRANCH',
      'BROKER',
      'COLOR',
      'CSV',
      'DECLARATION',
      'EMPLOYEE',
      'FINANCER',
      'FINANCE_PROVIDER',
      'HEADER',
      'INSURANCE',
      'INSURANCE_PROVIDER',
      'MODEL',
      'OFFER',
      'RTO',
      'SUBDEALERMODEL',
      'VEHICLE_COLOR'
    ],
    Purchase: ['STOCK_TRANSFER', 'VEHICLE_INWARD', 'TERMS_CONDITION'],
    Sales: ['BOOKING', 'FINANCE_DOCUMENT', 'FINANCE_LETTER', 'KYC'],
    Fund_Management: ['CASH_VOUCHER', 'CONTRA_VOUCHER', 'EXPENSE_ACCOUNT', 'FINANCER', 'WORKSHOP_RECEIPT'],
    Fund_Master: ['BANK', 'BANK_SUB_PAYMENT_MODE', 'CASH_LOCATION', 'BANK_SUB_PAYMENT_MODE', 'EXPENSE_ACCOUNT'],
    Account: ['BROKER_LEDGER', 'RTO_PROCESS', 'LEDGER'],
    Rto: ['RTO_PROCESS'],
    Subdealer_Accounts: ['COMMISSION_PAYMENT', 'SUBDEALER_COMMISSION'],
    Quotation: ['CUSTOMER', 'QUOTATION'],
    User_Management: ['PERMISSION', 'ROLE', 'SUBDEALER', 'USER', 'USER_BUFFER', 'USER_PERMISSIONS', 'USER_STATUS']
  };

  useEffect(() => {
    fetchPermissions();
    if (id) fetchRole(id);
  }, [id]);

  const fetchPermissions = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/permissions');
      setPermissionsData(res.data.data);

      // Extract available actions
      const actions = [...new Set(res.data.data.map((p) => p.action))];
      setAvailableActions(actions);

      setLoading(false);
    } catch (err) {
      console.error('Error fetching permissions:', err);
      setError('Failed to fetch permissions. Please try again.');
      setLoading(false);
    }
  };

  const fetchRole = async (roleId) => {
    try {
      const res = await axiosInstance.get(`/roles/${roleId}`);
      const serverPerms = res.data.data.permissions ?? [];

      // Ensure permissions are loaded before setting form data
      if (permissionsData.length === 0) {
        await fetchPermissions();
      }

      const selectedPermissionIds = serverPerms.map((perm) => {
        if (typeof perm === 'object' && perm._id) {
          return perm._id;
        }
        return perm;
      });

      setFormData({
        ...res.data.data,
        permissions: selectedPermissionIds
      });
    } catch (error) {
      console.error('Error fetching role:', error);
      setError('Failed to fetch role data. Please try again.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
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

  const toggleModule = (module) => {
    setExpandedModules((prev) => ({
      ...prev,
      [module]: !prev[module]
    }));
  };

  const handleGlobalAction = (actionType) => {
    setFormData((prev) => {
      let newPermissions = [];

      if (actionType === 'none') {
        return { ...prev, permissions: [] };
      }

      if (actionType === 'selectAll') {
        newPermissions = permissionsData.map((p) => p._id);
      }

      if (actionType === 'viewOnly') {
        newPermissions = permissionsData.filter((p) => p.action === 'READ').map((p) => p._id);
      }

      return { ...prev, permissions: newPermissions };
    });
  };

  const formatLabel = (text) => {
    return text
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  const isPermissionEnabled = (permissionId) => {
    return formData.permissions.includes(permissionId);
  };

  const getPermissionsForModule = (module) => {
    return permissionsData.filter((p) => p.module === module);
  };

  const getFilteredMainModules = () => {
    return Object.keys(mainModules).filter((mainModule) => {
      if (!searchTerm) return true;

      const mainModuleMatch = mainModule.toLowerCase().includes(searchTerm.toLowerCase());
      const submoduleMatch = mainModules[mainModule].some((submodule) => submodule.toLowerCase().includes(searchTerm.toLowerCase()));

      return mainModuleMatch || submoduleMatch;
    });
  };

  const validate = () => {
    const { name, permissions } = formData;
    const errs = {};

    if (!name.trim()) errs.name = 'Role name is required';
    if (permissions.length === 0) errs.permissions = 'Please grant at least one permission';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...formData
    };

    try {
      if (id) {
        await axiosInstance.put(`/roles/${id}`, payload);
        await showFormSubmitToast('Role updated successfully!', () => navigate('/roles/all-role'));
      } else {
        await axiosInstance.post('/roles', payload);
        await showFormSubmitToast('Role created successfully!', () => navigate('/roles/all-role'));
      }
    } catch (error) {
      console.error('Role save error:', error);
      showFormSubmitError(error);
    }
  };

  const handleCancel = () => navigate('/roles/all-role');

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="primary" size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-4">
        <CAlert color="danger">{error}</CAlert>
        <CButton color="primary" onClick={fetchPermissions}>
          Retry
        </CButton>
      </div>
    );
  }

  return (
    <div>
      <h4>{id ? 'Edit' : 'Add'} Role</h4>

      <div className="form-container">
        <div className="page-header">
          <form onSubmit={handleSubmit}>
            <div className="form-note">
              <span className="required">*</span> Field is mandatory
            </div>

            {/* ------------ Details block ------------- */}
            <div className="user-details">
              <div className="input-box">
                <div className="details-container">
                  <span className="details">Role Name</span>
                  <span className="required">*</span>
                </div>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilUser} />
                  </CInputGroupText>
                  <CFormInput type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter role name" />
                </CInputGroup>
                {errors.name && <p className="error">{errors.name}</p>}
              </div>

              {/* Description */}
              <div className="input-box">
                <span className="details">Description</span>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilListRich} />
                  </CInputGroupText>
                  <CFormInput
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter role description"
                  />
                </CInputGroup>
              </div>

              <div className="input-box">
                <span className="details">Active Status</span>
                <CFormSwitch
                  label={formData.is_active ? 'Active' : 'Inactive'}
                  checked={formData.is_active}
                  onChange={() => setFormData((prev) => ({ ...prev, is_active: !prev.is_active }))}
                />
              </div>
            </div>

            {/* ------------ Permissions table ------------- */}
            <div className="permissions-container">
              <CRow className="mb-3 align-items-center">
                <CCol>
                  <h6 className="mb-0">Permissions</h6>
                </CCol>
                <CCol className="text-end">
                  <CButtonGroup>
                    <CButton color="secondary" onClick={() => handleGlobalAction('none')} variant="outline">
                      None
                    </CButton>
                    <CButton color="secondary" onClick={() => handleGlobalAction('selectAll')} variant="outline">
                      Select All
                    </CButton>
                    <CButton color="secondary" onClick={() => handleGlobalAction('viewOnly')} variant="outline">
                      View Only
                    </CButton>
                  </CButtonGroup>
                </CCol>
              </CRow>

              <CRow className="mb-3 align-items-center">
                <CCol>
                  <CInputGroup className="search-box">
                    <CInputGroupText className="input-icon">
                      <CIcon icon={cilSearch} />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="Search modules or submodules..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{ height: '35px' }}
                    />
                  </CInputGroup>
                </CCol>
              </CRow>

              <CAccordion>
                {getFilteredMainModules().map((mainModule) => (
                  <CAccordionItem key={mainModule}>
                    <CAccordionHeader onClick={() => toggleModule(mainModule)}>
                      <div className="d-flex justify-content-between w-100 me-3">
                        <h6 className="mb-0">{formatLabel(mainModule)}</h6>
                        <span className="badge bg-primary rounded-pill">{mainModules[mainModule].length} submodules</span>
                      </div>
                    </CAccordionHeader>
                    <CAccordionBody>
                      <CTable bordered responsive hover small className="permission-table">
                        <CTableHead color="light">
                          <CTableRow>
                            <CTableHeaderCell scope="col">Submodule</CTableHeaderCell>
                            {availableActions.map((action) => (
                              <CTableHeaderCell key={action} scope="col" className="text-center">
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
                                  <CTableHeaderCell scope="row">{formatLabel(submodule)}</CTableHeaderCell>
                                  {availableActions.map((action) => {
                                    const permission = submodulePermissions.find((p) => p.action === action);
                                    return (
                                      <CTableDataCell key={`${submodule}-${action}`} className="text-center">
                                        {permission ? (
                                          <CFormCheck
                                            type="checkbox"
                                            checked={isPermissionEnabled(permission._id)}
                                            onChange={() => togglePermission(permission._id)}
                                            aria-label={`${submodule}-${action}`}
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
                    </CAccordionBody>
                  </CAccordionItem>
                ))}
              </CAccordion>

              {errors.permissions && (
                <p className="error" style={{ color: 'red' }}>
                  {errors.permissions}
                </p>
              )}
            </div>

            {/* ------------ Buttons ------------- */}
            <FormButtons onCancel={handleCancel} />
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateRoleWithHierarchy;
