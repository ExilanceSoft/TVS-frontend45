// const menuItems = {
//   items: [
//     {
//       id: 'navigation',
//       title: 'Navigation',
//       type: 'group',
//       icon: 'icon-navigation',
//       children: [
//         {
//           id: 'dashboard',
//           title: 'Dashboard',
//           type: 'item',
//           icon: 'feather icon-home',
//           url: '/app/dashboard/analytics'
//         }
//       ]
//     },

//     /*********************************/
//     {
//       id: 'components',
//       title: 'Components',
//       type: 'group',
//       icon: 'icon-navigation',
//       children: [
//         {
//           id: 'purchase',
//           title: 'Purchase',
//           type: 'collapse',
//           icon: 'fas fa-warehouse',
//           children: [
//             {
//               id: 'inward list',
//               title: 'Inward Stock',
//               type: 'item',
//               url: '/inward-list'
//             },
//             {
//               id: 'stock verification',
//               title: 'Stock Verification',
//               type: 'item',
//               url: '/stock-verification'
//             },
//             {
//               id: 'stock-transfer',
//               title: 'Stock Transfer',
//               type: 'item',
//               url: '/stock-transfer'
//             },
//             {
//               id: 'upload-challan',
//               title: 'Upload Challan',
//               type: 'item',
//               url: '/upload-challan'
//             }
//           ]
//         },
//         {
//           id: 'booking-form',
//           title: 'Sales',
//           type: 'collapse',
//           icon: 'feather icon-file-text',
//           children: [
//             {
//               id: 'booking form',
//               title: 'New Booking',
//               type: 'item',
//               url: '/booking-form'
//             },
//             {
//               id: 'booking list',
//               title: 'All Booking',
//               type: 'item',
//               url: '/booking-list'
//             },
//             // {
//             //   id: 'upload kyc',
//             //   title: 'Upload KYC',
//             //   type: 'item',
//             //   url: '/upload-kyc'
//             // },
//             // {
//             //   id: 'upload finance',
//             //   title: 'Upload Finance Letter',
//             //   type: 'item',
//             //   url: '/upload-finance'
//             // },
//             {
//               id: 'delivary challan',
//               title: 'Delivery Challan',
//               type: 'item',
//               url: '/delivery-challan'
//             },
//             {
//               id: 'invoice',
//               title: 'GST Invoice',
//               type: 'item',
//               url: '/invoice'
//             },
//             {
//               id: 'helmet invoice',
//               title: 'Helmet Invoice',
//               type: 'item',
//               url: '/helmet-invoice'
//             },
//             {
//               id: 'deal-form',
//               title: 'Deal Form',
//               type: 'item',
//               url: '/deal-form'
//             },
//             // {
//             //   id: 'pending updates',
//             //   title: 'Altration Request',
//             //   type: 'item',
//             //   url: '/pending-updates'
//             // },
//             {
//               id: 'upload deal',
//               title: 'Upload Deal Form & Delivary Challan',
//               type: 'item',
//               url: '/upload-deal'
//             }
//           ]
//         },
//         {
//           id: 'sales report',
//           title: 'Sales Report',
//           type: 'collapse',
//           icon: 'feather icon-file-text',
//           children: [
//             {
//               id: 'sales report',
//               title: 'Sales Person Wise',
//               type: 'item',
//               url: '/sales-report'
//             }
//           ]
//         },
//         {
//           id: 'customers',
//           title: 'Quotation',
//           type: 'collapse',
//           icon: 'feather icon-users',
//           children: [
//             {
//               id: 'customers list',
//               title: 'Customer Quotation',
//               type: 'item',
//               url: '/customers/customers-list'
//             }
//           ]
//         },
//         {
//           id: 'account',
//           title: 'Account',
//           type: 'collapse',
//           icon: 'fas fa-university',

//           children: [
//             {
//               id: 'account-dashboard',
//               title: 'PF/NPF Dashboard',
//               type: 'item',
//               url: '/account-dashboard'
//             },
//             {
//               id: 'receipts',
//               title: 'Receipts',
//               type: 'item',
//               url: '/account/receipt'
//             },
//             {
//               id: 'debit-note',
//               title: 'Debit Note',
//               type: 'item',
//               url: '/debit-note'
//             },
//             // {
//             //   id: 'pending-receipts',
//             //   title: 'Pending Receipts',
//             //   type: 'item',
//             //   url: '/account/pending-receipt'
//             // },
//             {
//               id: 'all-receipts',
//               title: 'All Receipts',
//               type: 'item',
//               url: '/account/all-receipt'
//             },
//             {
//               id: 'view-ledgers',
//               title: 'Ledgers',
//               type: 'item',
//               url: '/view-ledgers'
//             },
//             {
//               id: 'view-ledgers',
//               title: 'Exchange Ledger',
//               type: 'item',
//               url: '/exchange-ledgers'
//             }
//           ]
//         },
//         {
//           id: 'insurance',
//           title: 'Insurance',
//           type: 'collapse',
//           icon: 'fas fa-layer-group',
//           children: [
//             {
//               id: 'dashboard',
//               title: 'Dashboard',
//               type: 'item',
//               icon: 'feather icon-home',
//               url: '/insurance-dashboard'
//             },
//             // {
//             //   id: 'add-insurance',
//             //   title: 'Add Insurance',
//             //   type: 'item',
//             //   url: '/add-insurance'
//             // },
//             // {
//             //   id: 'manage-insurance',
//             //   title: 'Manage Insurance',
//             //   type: 'item',
//             //   url: '/insurance-list'
//             // },
//             {
//               id: 'report',
//               title: 'Add Insurance',
//               type: 'item',
//               url: '/insurance-report'
//             }
//           ]
//         },
//         {
//           id: 'rto',
//           title: 'RTO',
//           type: 'collapse',
//           icon: 'fas fa-truck',
//           children: [
//             {
//               id: 'rto-dashboard',
//               title: 'Dashboard',
//               type: 'item',
//               icon: 'feather icon-home',
//               url: '/rto-dashboard'
//             },
//             {
//               id: 'application',
//               title: 'Application',
//               type: 'item',
//               url: '/rto/application'
//             },
//             {
//               id: 'rto-paper',
//               title: 'RTO Paper',
//               type: 'item',
//               url: '/rto/rto-paper'
//             },
//             {
//               id: 'rto-tax',
//               title: 'RTO TAX',
//               type: 'item',
//               url: '/rto/rto-tax'
//             },
//             {
//               id: 'hsrp-ordering',
//               title: 'HSRP Ordering',
//               type: 'item',
//               url: '/rto/hsrp-ordering'
//             },
//             {
//               id: 'hsrp-installation',
//               title: 'HSRP Installation',
//               type: 'item',
//               url: '/rto/hsrp-installation'
//             },
//             {
//               id: 'rc-confirmation',
//               title: 'RC Confirmation',
//               type: 'item',
//               url: '/rto/rc-confirmation'
//             },
//             {
//               id: 'rto-report',
//               title: 'Report',
//               type: 'item',
//               url: '/rto/report'
//             }
//           ]
//         },
//         {
//           id: 'fund-management',
//           title: 'Fund Management',
//           type: 'collapse',
//           icon: 'fas fa-university',
//           children: [
//             {
//               id: 'receipts',
//               title: 'Cash Voucher',
//               type: 'item',
//               url: '/cash-voucher'
//             },
//             {
//               id: 'receipts',
//               title: 'Contra Voucher',
//               type: 'item',
//               url: '/contra-voucher'
//             },
//             {
//               id: 'contra approval',
//               title: 'Contra Approval',
//               type: 'item',
//               url: '/contra-approval'
//             },
//             {
//               id: 'receipts',
//               title: 'Workshop Cash Receipt',
//               type: 'item',
//               url: '/workshop-receipt'
//             },
//             // {
//             //   id: 'workshop approval',
//             //   title: 'Workshop Approval',
//             //   type: 'item',
//             //   url: '/workshop-approval'
//             // },
//             {
//               id: 'receipts',
//               title: 'All Cash Receipt',
//               type: 'item',
//               url: '/cash-receipt'
//             },
//             {
//               id: 'receipts',
//               title: 'Cash Book',
//               type: 'item',
//               url: '/cash-book'
//             },
//             {
//               id: 'receipts',
//               title: 'Day Book',
//               type: 'item',
//               url: '/day-book'
//             },
//             {
//               id: 'receipts',
//               title: 'Report',
//               type: 'item',
//               url: '/fund-report'
//             }
//           ]
//         },
//         {
//           id: 'master',
//           title: 'Masters',
//           type: 'collapse',
//           icon: 'fas fa-medal',
//           children: [
//             {
//               id: 'branch-list',
//               title: 'Location',
//               type: 'item',
//               url: '/branch/branch-list'
//             },
//             {
//               id: 'headers list',
//               title: 'Headers',
//               type: 'item',
//               url: '/headers/headers-list'
//             },
//             {
//               id: 'all models',
//               title: 'Vehicles',
//               type: 'item',
//               url: '/model/model-list'
//             },
//             {
//               id: 'category list',
//               title: 'Accessory Categories',
//               type: 'item',
//               url: '/categories/categories-list'
//             },
//             {
//               id: 'accessories list',
//               title: 'Accessories',
//               type: 'item',
//               url: '/accessories/accessories-list'
//             },
//             {
//               id: 'color list',
//               title: 'Colour',
//               type: 'item',
//               url: '/color/color-list'
//             },
//             {
//               id: 'documents list',
//               title: 'Documents',
//               type: 'item',
//               url: '/documents/documents-list'
//             },
//             {
//               id: 'conditions list',
//               title: 'Terms & Conditions',
//               type: 'item',
//               url: '/conditions/conditions-list'
//             },
//             {
//               id: 'offers List',
//               title: 'Offer List',
//               type: 'item',
//               url: '/offers/offer-list'
//             },
//             {
//               id: 'attachments list',
//               title: 'Attachments',
//               type: 'item',
//               url: '/attachments/attachments-list'
//             },
//             {
//               id: 'declaration list',
//               title: 'Declaration',
//               type: 'item',
//               url: '/declaration-master'
//             },
//             {
//               id: 'rto-list',
//               title: 'RTO',
//               type: 'item',
//               url: '/rto/rto-list'
//             },
//             {
//               id: 'financers-list',
//               title: 'Financer List',
//               type: 'item',
//               url: '/financer/financer-list'
//             },
//             {
//               id: 'rates-list',
//               title: 'Finance Rates',
//               type: 'item',
//               url: '/financer-rates/rates-list'
//             },
//             {
//               id: 'provider-list',
//               title: 'Insurance Providers',
//               type: 'item',
//               url: '/insurance-provider/provider-list'
//             },
//             {
//               id: 'broker list',
//               title: 'Broker List',
//               type: 'item',
//               url: '/broker/broker-list'
//             },
//             {
//               id: 'broker range',
//               title: 'Broker Commission Range',
//               type: 'item',
//               url: '/broker/broker-range'
//             }
//           ]
//         },
//         {
//           id: 'fund master',
//           title: 'Fund Master',
//           type: 'collapse',
//           icon: 'fas fa-university',

//           children: [
//             {
//               id: 'receipts',
//               title: 'Cash Account Master',
//               type: 'item',
//               url: '/cash-master'
//             },
//             {
//               id: 'receipts',
//               title: 'Bank Account Master',
//               type: 'item',
//               url: '/bank-master'
//             },
//             {
//               id: 'payment mode',
//               title: 'Payment Mode',
//               type: 'item',
//               url: '/payment-mode'
//             },
//             {
//               id: 'expense',
//               title: 'Expense Master',
//               type: 'item',
//               url: '/expense'
//             },
//             {
//               id: 'opening balance',
//               title: 'Add Opening Balance',
//               type: 'item',
//               url: '/opening-balance'
//             }
//           ]
//         },
        // {
        //   id: 'accessories billing',
        //   title: 'Accessories Billing',
        //   type: 'item',
        //   icon: 'fas fa-gem',
        //   url: '/accessories-billing'
        // }
//       ]
//     },

//     /****************************************************************************/
//     {
//       id: 'sub dealer',
//       title: 'SUB DEALER',
//       type: 'group',
//       icon: 'icon-navigation',
//       children: [
//         {
//           id: 'sub-master',
//           title: 'Master',
//           type: 'collapse',
//           icon: 'feather icon-shield',
//           children: [
//             {
//               id: 'subdealer list',
//               title: 'Subdealer List',
//               type: 'item',
//               url: '/subdealer-list'
//             },
//             {
//               id: 'commision',
//               title: 'Subdealer Commision',
//               type: 'item',
//               url: '/subdealer-commission'
//             },
//             {
//               id: 'commision',
//               title: 'Calculate Commision',
//               type: 'item',
//               url: '/subdealer/calculate-commission'
//             }
//           ]
//         },
//         {
//           id: 'subdealer-booking',
//           title: 'Booking',
//           type: 'collapse',
//           icon: 'feather icon-shield',
//           children: [
//             {
//               id: 'new booking',
//               title: 'New Booking',
//               type: 'item',
//               url: '/subdealer-booking'
//             },
//             {
//               id: 'all subdealer booking',
//               title: ' All Booking',
//               type: 'item',
//               url: '/subdealer-all-bookings'
//             },
//             {
//               id: 'subdealer delivary challan',
//               title: 'Delivery Challan',
//               type: 'item',
//               url: '/delivery-challan'
//             },
//             {
//               id: 'subdealer invoice',
//               title: 'Invoice',
//               type: 'item',
//               url: '/invoice'
//             },
//             {
//               id: 'subdealer deal-form',
//               title: 'Deal Form',
//               type: 'item',
//               url: '/deal-form'
//             }
//           ]
//         },
//         {
//           id: 'subdealer-account',
//           title: 'Account',
//           type: 'collapse',
//           icon: 'fas fa-university',

//           children: [
//             // {
//             //   id: 'account-dashboard',
//             //   title: 'PF/NPF Dashboard',
//             //   type: 'item',
//             //   url: '/account-dashboard'
//             // },
//             {
//               id: 'add-balance',
//               title: 'Add Balance',
//               type: 'item',
//               url: '/subdealer-account/add-balance'
//             },
//             {
//               id: 'onaccount-balance',
//               title: 'OnAccount Balance',
//               type: 'item',
//               url: '/subdealer-account/onaccount-balance'
//             },
//             {
//               id: 'receipts',
//               title: 'Finance Payment',
//               type: 'item',
//               url: '/subdealer-account/receipt'
//             },
//             {
//               id: 'subdealer ledger',
//               title: 'Subdealer Ledger',
//               type: 'item',
//               url: '/subdealer-ledger'
//             },
//             {
//               id: 'sub-ledger',
//               title: 'Customer Ledger',
//               type: 'item',
//               url: '/subdealer/customer-ledger'
//             },
//             {
//               id: 'summary',
//               title: 'Summary',
//               type: 'item',
//               url: '/subdealer/summary'
//             },
//             {
//               id: 'subdealer payment',
//               title: 'Subdealer Commission ',
//               type: 'item',
//               url: '/subdealer/payment'
//             },
//             {
//               id: 'subdealer payment',
//               title: 'Payment Summary',
//               type: 'item',
//               url: '/subdealer/payment-summary'
//             }
//           ]
//         }
//       ]
//     },
//     /*********************************************************** */
//     {
//       id: 'user management',
//       title: 'User Management',
//       type: 'group',
//       icon: 'icon-navigation',
//       children: [
//         {
//           id: 'role',
//           title: 'Roles',
//           type: 'collapse',
//           icon: 'feather icon-shield',
//           children: [
//             {
//               id: 'create role',
//               title: 'Create Role',
//               type: 'item',
//               url: '/roles/create-role'
//             },
//             {
//               id: 'all roles',
//               title: 'All Roles',
//               type: 'item',
//               url: '/roles/all-role'
//             }
//           ]
//         },
//         {
//           id: 'user',
//           title: 'User',
//           type: 'collapse',
//           icon: 'feather icon-user',
//           children: [
//             {
//               id: 'add user',
//               title: 'Add User',
//               type: 'item',
//               url: '/users/add-user'
//             },
//             {
//               id: 'users list',
//               title: 'Users List',
//               type: 'item',
//               url: '/users/users-list'
//             }
//           ]
//         },
//         {
//           id: 'buffer',
//           title: 'Buffer',
//           type: 'collapse',
//           icon: 'fas fa-layer-group',
//           children: [
//             {
//               id: 'buffer-list',
//               title: 'Buffer Reports',
//               type: 'item',
//               url: '/buffer/buffer-list'
//             }
//           ]
//         },
//         {
//           id: 'manager deviation',
//           title: 'Manager Deviation',
//           type: 'item',
//           icon: 'feather icon-home',
//           url: '/manager-deviation'
//         }
//       ]
//     }
//   ]
// };

// export default menuItems;

/******************************       PERMISSINS           *******************************/

const userPermissions = JSON.parse(localStorage.getItem('userPermissions')) || [];
console.log(userPermissions);

const hasPermission = (moduleName, action) => {
  return userPermissions.some((perm) => perm.module === moduleName && perm.action === action);
};

const urlToModuleMap = {
  '/app/dashboard/analytics': 'DASHBOARD_READ',

  '/inward-list': 'VEHICLE_INWARD_READ',
  '/stock-verification': 'VEHICLE_INWARD_APPROVE',
  '/stock-transfer': 'STOCK_TRANSFER_CREATE',
  '/upload-challan': 'STOCK_TRANSFER_UPDATE',

  // Sales
  '/booking-form': 'BOOKING_CREATE',
  '/booking-list': 'BOOKING_READ',
  '/delivery-challan': 'BOOKING_DELIVERY_CHALLAN',
  '/invoice': 'BOOKING_GST_INVOICE',
  '/helmet-invoice': 'BOOKING_HELMET_INVOICE',
  '/deal-form': 'BOOKING_DEAL_FORM',
  '/upload-deal': 'BOOKING_UPLOAD',
  '/sales-report': 'BOOKING_READ',

  // Account
  '/account-dashboard': 'LEDGER_READ',
  '/account/receipt': 'LEDGER_CREATE',
  '/debit-note': 'LEDGER_CREATE',
  '/account/all-receipt': 'LEDGER_READ',
  '/view-ledgers': 'LEDGER_READ',
  '/exchange-ledgers': 'BROKER_LEDGER_READ',

  // Insurance
  '/insurance-dashboard': 'INSURANCE_READ',
  '/insurance-report': 'INSURANCE_CREATE',

  // RTO
  '/rto-dashboard': 'RTO_PROCESS_READ',
  '/rto/application': 'RTO_PROCESS_READ',
  '/rto/rto-paper': 'RTO_PROCESS_READ',
  '/rto/rto-tax': 'RTO_PROCESS_READ',
  '/rto/hsrp-ordering': 'RTO_PROCESS_READ',
  '/rto/hsrp-installation': 'RTO_PROCESS_READ',
  '/rto/rc-confirmation': 'RTO_PROCESS_READ',
  '/rto/report': 'RTO_PROCESS_READ',

  // Fund Management
  '/cash-voucher': 'CASH_VOUCHER_CREATE',
  '/contra-voucher': 'CONTRA_VOUCHER_CREATE',
  '/contra-approval': 'CONTRA_VOUCHER_APPROVE',
  '/workshop-receipt': 'WORKSHOP_RECEIPT_CREATE',
  '/cash-receipt': 'CASH_VOUCHER_READ',
  '/cash-book': 'CASH_VOUCHER_READ',
  '/day-book': 'CASH_VOUCHER_READ',
  '/fund-report': 'CASH_VOUCHER_READ',

  // Masters
  '/branch/branch-list': 'BRANCH_READ',
  '/headers/headers-list': 'HEADER_READ',
  '/model/model-list': 'MODEL_READ,SUBDEALERMODEL_READ',
  '/categories/categories-list': 'ACCESSORY_CATEGORY_READ',
  '/accessories/accessories-list': 'ACCESSORY_READ',
  '/color/color-list': 'COLOR_READ',
  '/documents/documents-list': 'DOCUMENTS_READ',
  '/conditions/conditions-list': 'TERMS_CONDITION_READ,TERMS_CONDITION_CREATE',
  '/offers/offer-list': 'OFFER_READ',
  '/attachments/attachments-list': 'ATTACHMENTS_READ',
  '/declaration-master': 'DECLARATION_READ',
  '/rto/rto-list': 'RTO_READ',
  '/financer/financer-list': 'FINANCE_PROVIDER_READ',
  '/financer-rates/rates-list': 'FINANCE_READ',
  '/insurance-provider/provider-list': 'INSURANCE_PROVIDER_READ',
  '/broker/broker-list': 'BROKER_READ',
  '/broker/broker-range': 'BROKER_READ',

  // Fund Master
  '/cash-master': 'CASH_LOCATION_READ',
  '/bank-master': 'BANK_READ',
  '/payment-mode': 'BANK_SUB_PAYMENT_MODE_CREATE,BANK_SUB_PAYMENT_MODE_READ',
  '/expense': 'EXPENSE_ACCOUNT_READ',
  '/opening-balance': 'FINANCE_CREATE',
  '/accessories-billing': 'ACCESSORY_BILLING_CREATE',

  //subdealer masters
  '/subdealer-list': 'SUBDEALER_READ',
  '/subdealer-commission': 'SUBDEALER_COMMISSION_READ',
  '/subdealer/calculate-commission': 'SUBDEALER_COMMISSION_READ',

  //subdealer-booking
  '/subdealer-booking': 'BOOKING_CREATE',
  '/subdealer-all-bookings': 'BOOKING_READ',
  '/subdealer/delivery-challan': 'BOOKING_DELIVERY_CHALLAN',
  '/subdealer/invoice': 'BOOKING_GST_INVOICE',
  '/subdealer/deal-form': 'BOOKING_DEAL_FORM',

  //subdealer account
  '/subdealer-account/add-balance': 'SUBDEALER_ON_ACCOUNT_CREATE',

  '/subdealer-account/onaccount-balance': 'SUBDEALER_ON_ACCOUNT_READ',

  '/subdealer-account/receipt': 'FINANCE_DISBURSEMENT_READ',
  '/subdealer-ledger': 'SUBDEALER_READ',
  '/subdealer/customer-ledger': 'LEDGER_VIEW',
  '/subdealer/summary': 'SUBDEALER_READ',
  '/subdealer/payment': 'COMMISSION_PAYMENT_CREATE',
  '/subdealer/payment-summary': 'COMMISSION_PAYMENT_READ',

  // User Management
  '/roles/create-role': 'ROLE_CREATE',
  '/roles/all-role': 'ROLE_READ',
  '/users/add-user': 'USER_CREATE',
  '/users/users-list': 'USER_READ',
  '/buffer/buffer-list': 'USER_BUFFER_READ',
  '/customers/customers-list': 'CUSTOMER_READ',
  '/manager-deviation': 'USER_READ'
};

const filterMenuItems = (items) => {
  return items
    .map((item) => {
      if (item.children) {
        const filteredChildren = filterMenuItems(item.children);
        return filteredChildren.length > 0 ? { ...item, children: filteredChildren } : null;
      }

      if (item.url) {
        const moduleAction = urlToModuleMap[item.url];
        if (moduleAction) {
          const [module, action] = moduleAction.split('_');
          return hasPermission(module, action) ? item : null;
        }
      }
      return item;
    })
    .filter(Boolean);
};

const fullMenuItems = {
  items: [
    {
      id: 'navigation',
      title: 'Navigation',
      type: 'group',
      icon: 'icon-navigation',
      children: [
        {
          id: 'dashboard',
          title: 'Dashboard',
          type: 'item',
          icon: 'feather icon-home',
          url: '/app/dashboard/analytics'
        }
      ]
    },

    /*********************************/
    {
      id: 'components',
      title: 'Components',
      type: 'group',
      icon: 'icon-navigation',
      children: [
        {
          id: 'purchase',
          title: 'Purchase',
          type: 'collapse',
          icon: 'fas fa-warehouse',
          children: [
            {
              id: 'inward list',
              title: 'Inward Stock',
              type: 'item',
              url: '/inward-list'
            },
            {
              id: 'stock verification',
              title: 'Stock Verification',
              type: 'item',
              url: '/stock-verification'
            },
            {
              id: 'stock-transfer',
              title: 'Stock Transfer',
              type: 'item',
              url: '/stock-transfer'
            },
            {
              id: 'upload-challan',
              title: 'Upload Challan',
              type: 'item',
              url: '/upload-challan'
            }
          ]
        },
        {
          id: 'booking-form',
          title: 'Sales',
          type: 'collapse',
          icon: 'feather icon-file-text',
          children: [
            {
              id: 'booking form',
              title: 'New Booking',
              type: 'item',
              url: '/booking-form'
            },
            {
              id: 'booking list',
              title: 'All Booking',
              type: 'item',
              url: '/booking-list'
            },
            // {
            //   id: 'upload kyc',
            //   title: 'Upload KYC',
            //   type: 'item',
            //   url: '/upload-kyc'
            // },
            // {
            //   id: 'upload finance',
            //   title: 'Upload Finance Letter',
            //   type: 'item',
            //   url: '/upload-finance'
            // },
            {
              id: 'delivary challan',
              title: 'Delivery Challan',
              type: 'item',
              url: '/delivery-challan'
            },
            {
              id: 'invoice',
              title: 'GST Invoice',
              type: 'item',
              url: '/invoice'
            },
            {
              id: 'helmet invoice',
              title: 'Helmet Invoice',
              type: 'item',
              url: '/helmet-invoice'
            },
            {
              id: 'deal-form',
              title: 'Deal Form',
              type: 'item',
              url: '/deal-form'
            },
            {
              id: 'pending updates',
              title: 'Altration Request',
              type: 'item',
              url: '/pending-updates'
            },
            {
              id: 'upload deal',
              title: 'Upload Deal Form & Delivary Challan',
              type: 'item',
              url: '/upload-deal'
            }
          ]
        },
        {
          id: 'sales report',
          title: 'Sales Report',
          type: 'collapse',
          icon: 'feather icon-file-text',
          children: [
            {
              id: 'sales report',
              title: 'Sales Person Wise',
              type: 'item',
              url: '/sales-report'
            }
          ]
        },
        {
          id: 'customers',
          title: 'Quotation',
          type: 'collapse',
          icon: 'feather icon-users',
          children: [
            {
              id: 'customers list',
              title: 'Customer Quotation',
              type: 'item',
              url: '/customers/customers-list'
            }
          ]
        },
        {
          id: 'account',
          title: 'Account',
          type: 'collapse',
          icon: 'fas fa-university',

          children: [
            {
              id: 'account-dashboard',
              title: 'PF/NPF Dashboard',
              type: 'item',
              url: '/account-dashboard'
            },
            {
              id: 'receipts',
              title: 'Receipts',
              type: 'item',
              url: '/account/receipt'
            },
            {
              id: 'debit-note',
              title: 'Debit Note',
              type: 'item',
              url: '/debit-note'
            },
            // {
            //   id: 'pending-receipts',
            //   title: 'Pending Receipts',
            //   type: 'item',
            //   url: '/account/pending-receipt'
            // },
            {
              id: 'all-receipts',
              title: 'All Receipts',
              type: 'item',
              url: '/account/all-receipt'
            },
            {
              id: 'view-ledgers',
              title: 'Ledgers',
              type: 'item',
              url: '/view-ledgers'
            },
            {
              id: 'view-ledgers',
              title: 'Exchange Ledger',
              type: 'item',
              url: '/exchange-ledgers'
            }
          ]
        },
        {
          id: 'insurance',
          title: 'Insurance',
          type: 'collapse',
          icon: 'fas fa-layer-group',
          children: [
            {
              id: 'dashboard',
              title: 'Dashboard',
              type: 'item',
              icon: 'feather icon-home',
              url: '/insurance-dashboard'
            },
            // {
            //   id: 'add-insurance',
            //   title: 'Add Insurance',
            //   type: 'item',
            //   url: '/add-insurance'
            // },
            // {
            //   id: 'manage-insurance',
            //   title: 'Manage Insurance',
            //   type: 'item',
            //   url: '/insurance-list'
            // },
            {
              id: 'report',
              title: 'Add Insurance',
              type: 'item',
              url: '/insurance-report'
            }
          ]
        },
        {
          id: 'rto',
          title: 'RTO',
          type: 'collapse',
          icon: 'fas fa-truck',
          children: [
            {
              id: 'rto-dashboard',
              title: 'Dashboard',
              type: 'item',
              icon: 'feather icon-home',
              url: '/rto-dashboard'
            },
            {
              id: 'application',
              title: 'Application',
              type: 'item',
              url: '/rto/application'
            },
            {
              id: 'rto-paper',
              title: 'RTO Paper',
              type: 'item',
              url: '/rto/rto-paper'
            },
            {
              id: 'rto-tax',
              title: 'RTO TAX',
              type: 'item',
              url: '/rto/rto-tax'
            },
            {
              id: 'hsrp-ordering',
              title: 'HSRP Ordering',
              type: 'item',
              url: '/rto/hsrp-ordering'
            },
            {
              id: 'hsrp-installation',
              title: 'HSRP Installation',
              type: 'item',
              url: '/rto/hsrp-installation'
            },
            {
              id: 'rc-confirmation',
              title: 'RC Confirmation',
              type: 'item',
              url: '/rto/rc-confirmation'
            },
            {
              id: 'rto-report',
              title: 'Report',
              type: 'item',
              url: '/rto/report'
            }
          ]
        },
        {
          id: 'fund-management',
          title: 'Fund Management',
          type: 'collapse',
          icon: 'fas fa-university',
          children: [
            {
              id: 'receipts',
              title: 'Cash Voucher',
              type: 'item',
              url: '/cash-voucher'
            },
            {
              id: 'receipts',
              title: 'Contra Voucher',
              type: 'item',
              url: '/contra-voucher'
            },
            {
              id: 'contra approval',
              title: 'Contra Approval',
              type: 'item',
              url: '/contra-approval'
            },
            {
              id: 'receipts',
              title: 'Workshop Cash Receipt',
              type: 'item',
              url: '/workshop-receipt'
            },
            // {
            //   id: 'workshop approval',
            //   title: 'Workshop Approval',
            //   type: 'item',
            //   url: '/workshop-approval'
            // },
            {
              id: 'receipts',
              title: 'All Cash Receipt',
              type: 'item',
              url: '/cash-receipt'
            },
            {
              id: 'receipts',
              title: 'Cash Book',
              type: 'item',
              url: '/cash-book'
            },
            {
              id: 'receipts',
              title: 'Day Book',
              type: 'item',
              url: '/day-book'
            },
            {
              id: 'receipts',
              title: 'Report',
              type: 'item',
              url: '/fund-report'
            }
          ]
        },
        {
          id: 'master',
          title: 'Masters',
          type: 'collapse',
          icon: 'fas fa-medal',
          children: [
            {
              id: 'branch-list',
              title: 'Location',
              type: 'item',
              url: '/branch/branch-list'
            },
            {
              id: 'headers list',
              title: 'Headers',
              type: 'item',
              url: '/headers/headers-list'
            },
            {
              id: 'all models',
              title: 'Vehicles',
              type: 'item',
              url: '/model/model-list'
            },
            {
              id: 'category list',
              title: 'Accessory Categories',
              type: 'item',
              url: '/categories/categories-list'
            },
            {
              id: 'accessories list',
              title: 'Accessories',
              type: 'item',
              url: '/accessories/accessories-list'
            },
            {
              id: 'color list',
              title: 'Colour',
              type: 'item',
              url: '/color/color-list'
            },
            {
              id: 'documents list',
              title: 'Documents',
              type: 'item',
              url: '/documents/documents-list'
            },
            {
              id: 'conditions list',
              title: 'Terms & Conditions',
              type: 'item',
              url: '/conditions/conditions-list'
            },
            {
              id: 'offers List',
              title: 'Offer List',
              type: 'item',
              url: '/offers/offer-list'
            },
            {
              id: 'attachments list',
              title: 'Attachments',
              type: 'item',
              url: '/attachments/attachments-list'
            },
            {
              id: 'declaration list',
              title: 'Declaration',
              type: 'item',
              url: '/declaration-master'
            },
            {
              id: 'rto-list',
              title: 'RTO',
              type: 'item',
              url: '/rto/rto-list'
            },
            {
              id: 'financers-list',
              title: 'Financer List',
              type: 'item',
              url: '/financer/financer-list'
            },
            {
              id: 'rates-list',
              title: 'Finance Rates',
              type: 'item',
              url: '/financer-rates/rates-list'
            },
            {
              id: 'provider-list',
              title: 'Insurance Providers',
              type: 'item',
              url: '/insurance-provider/provider-list'
            },
            {
              id: 'broker list',
              title: 'Broker List',
              type: 'item',
              url: '/broker/broker-list'
            },
            {
              id: 'broker range',
              title: 'Broker Commission Range',
              type: 'item',
              url: '/broker/broker-range'
            }
          ]
        },
        {
          id: 'fund master',
          title: 'Fund Master',
          type: 'collapse',
          icon: 'fas fa-university',

          children: [
            {
              id: 'receipts',
              title: 'Cash Account Master',
              type: 'item',
              url: '/cash-master'
            },
            {
              id: 'receipts',
              title: 'Bank Account Master',
              type: 'item',
              url: '/bank-master'
            },
            {
              id: 'payment mode',
              title: 'Payment Mode',
              type: 'item',
              url: '/payment-mode'
            },
            {
              id: 'expense',
              title: 'Expense Master',
              type: 'item',
              url: '/expense'
            },
            {
              id: 'opening balance',
              title: 'Add Opening Balance',
              type: 'item',
              url: '/opening-balance'
            }
          ]
        }
      ]
    },

    /****************************************************************************/
    {
      id: 'sub dealer',
      title: 'SUB DEALER',
      type: 'group',
      icon: 'icon-navigation',
      children: [
        {
          id: 'sub-master',
          title: 'Master',
          type: 'collapse',
          icon: 'feather icon-shield',
          children: [
            {
              id: 'subdealer list',
              title: 'Subdealer List',
              type: 'item',
              url: '/subdealer-list'
            },
            {
              id: 'commision',
              title: 'Subdealer Commision',
              type: 'item',
              url: '/subdealer-commission'
            },
            {
              id: 'commision',
              title: 'Calculate Commision',
              type: 'item',
              url: '/subdealer/calculate-commission'
            }
          ]
        },
        {
          id: 'subdealer-booking',
          title: 'Booking',
          type: 'collapse',
          icon: 'feather icon-shield',
          children: [
            {
              id: 'new booking',
              title: 'New Booking',
              type: 'item',
              url: '/subdealer-booking'
            },
            {
              id: 'all subdealer booking',
              title: ' All Booking',
              type: 'item',
              url: '/subdealer-all-bookings'
            },
            {
              id: 'subdealer delivary challan',
              title: 'Delivery Challan',
              type: 'item',
              url: '/delivery-challan'
            },
            {
              id: 'subdealer invoice',
              title: 'Invoice',
              type: 'item',
              url: '/invoice'
            },
            {
              id: 'subdealer deal-form',
              title: 'Deal Form',
              type: 'item',
              url: '/deal-form'
            },
            {
              id: 'subdealer pending updates',
              title: 'Pending Updates',
              type: 'item',
              url: '/pending-updates'
            }
          ]
        },
        {
          id: 'subdealer-account',
          title: 'Account',
          type: 'collapse',
          icon: 'fas fa-university',

          children: [
            // {
            //   id: 'account-dashboard',
            //   title: 'PF/NPF Dashboard',
            //   type: 'item',
            //   url: '/account-dashboard'
            // },
            {
              id: 'add-balance',
              title: 'Add Balance',
              type: 'item',
              url: '/subdealer-account/add-balance'
            },
            {
              id: 'onaccount-balance',
              title: 'OnAccount Balance',
              type: 'item',
              url: '/subdealer-account/onaccount-balance'
            },
            {
              id: 'receipts',
              title: 'Finance Payment',
              type: 'item',
              url: '/subdealer-account/receipt'
            },
            {
              id: 'subdealer ledger',
              title: 'Subdealer Ledger',
              type: 'item',
              url: '/subdealer-ledger'
            },
            {
              id: 'sub-ledger',
              title: 'Customer Ledger',
              type: 'item',
              url: '/subdealer/customer-ledger'
            },
            {
              id: 'summary',
              title: 'Summary',
              type: 'item',
              url: '/subdealer/summary'
            },
            {
              id: 'subdealer payment',
              title: 'Subdealer Commission ',
              type: 'item',
              url: '/subdealer/payment'
            },
            {
              id: 'subdealer payment',
              title: 'Payment Summary',
              type: 'item',
              url: '/subdealer/payment-summary'
            }
          ]
        }
      ]
    },
    {
      id: 'user management',
      title: 'User Management',
      type: 'group',
      icon: 'icon-navigation',
      children: [
        {
          id: 'role',
          title: 'Roles',
          type: 'collapse',
          icon: 'feather icon-shield',
          children: [
            {
              id: 'create role',
              title: 'Create Role',
              type: 'item',
              url: '/roles/create-role'
            },
            {
              id: 'all roles',
              title: 'All Roles',
              type: 'item',
              url: '/roles/all-role'
            }
          ]
        },
        {
          id: 'user',
          title: 'User',
          type: 'collapse',
          icon: 'feather icon-user',
          children: [
            {
              id: 'add user',
              title: 'Add User',
              type: 'item',
              url: '/users/add-user'
            },
            {
              id: 'users list',
              title: 'Users List',
              type: 'item',
              url: '/users/users-list'
            }
          ]
        },
        {
          id: 'buffer',
          title: 'Buffer',
          type: 'collapse',
          icon: 'fas fa-layer-group',
          children: [
            {
              id: 'buffer-list',
              title: 'Buffer Reports',
              type: 'item',
              url: '/buffer/buffer-list'
            }
          ]
        },
        {
          id: 'manager deviation',
          title: 'Manager Deviation',
          type: 'item',
          icon: 'feather icon-home',
          url: '/manager-deviation'
        }
      ]
    }
  ]
};

const menuItems = {
  items: filterMenuItems(fullMenuItems.items)
};

export default menuItems;
