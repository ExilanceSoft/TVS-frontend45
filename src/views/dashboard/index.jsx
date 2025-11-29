import React, { useEffect, useState } from 'react';

// react-bootstrap
import { Row, Col, Card, Table, Badge } from 'react-bootstrap';

// third party
import Chart from 'react-apexcharts';

// project import
import OrderCard from '../../components/Widgets/Statistic/OrderCard';

import uniqueVisitorChart from './chart/analytics-unique-visitor-chart';
import customerChart from './chart/analytics-cuatomer-chart';
import customerChart1 from './chart/analytics-cuatomer-chart-1';
import axiosInstance from 'axiosInstance';
import { Button } from '@mui/material';
import ViewBooking from 'views/sales/BookingDetails';
import { showError } from 'utils/sweetAlerts';

// ==============================|| DASHBOARD ANALYTICS ||============================== //

const DashAnalytics = () => {
  const [allBookings, setAllBookings] = useState([]);
  const [pendingBookings, setPendingBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchAllBookings();
  }, []);

  const fetchAllBookings = async () => {
    try {
      const response = await axiosInstance.get('/bookings');
      if (response.data.success) {
        setAllBookings(response.data.data.bookings || []);

        // Filter bookings with status PENDING_APPROVAL or PENDING_APPROVAL_DISCOUNT_LIMIT_EXCEED
        const filteredBookings = response.data.data.bookings.filter(
          (booking) => booking.status === 'PENDING_APPROVAL' || booking.status === 'PENDING_APPROVAL_DISCOUNT_LIMIT_EXCEED'
        );

        setPendingBookings(filteredBookings);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING_APPROVAL':
        return <Badge bg="warning">Pending Approval</Badge>;
      case 'PENDING_APPROVAL_DISCOUNT_LIMIT_EXCEED':
        return <Badge bg="danger">Discount Limit Exceeded</Badge>;
      case 'ALLOCATED':
        return <Badge bg="success">Approved</Badge>;
      case 'REJECTED':
        return <Badge bg="danger">Rejected</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const handleViewBooking = async (id) => {
    try {
      const response = await axiosInstance.get(`/bookings/${id}`);
      setSelectedBooking(response.data.data);
      setViewModalVisible(true);
    } catch (error) {
      console.log('Error fetching booking details', error);
      showError(error);
    }
  };

  return (
    <React.Fragment>
      <Row>
        {/* order cards */}
        <Col md={6} xl={3}>
          <OrderCard
            params={{
              title: 'Orders Received',
              class: 'bg-c-blue',
              icon: 'feather icon-shopping-cart',
              primaryText: '486',
              secondaryText: 'Completed Orders',
              extraText: '351'
            }}
          />
        </Col>
        <Col md={6} xl={3}>
          <OrderCard
            params={{
              title: 'Total Sales',
              class: 'bg-c-green',
              icon: 'feather icon-tag',
              primaryText: '1641',
              secondaryText: 'This Month',
              extraText: '213'
            }}
          />
        </Col>
        <Col md={6} xl={3}>
          <OrderCard
            params={{
              title: 'Revenue',
              class: 'bg-c-yellow',
              icon: 'feather icon-repeat',
              primaryText: '$42,562',
              secondaryText: 'This Month',
              extraText: '$5,032'
            }}
          />
        </Col>
        <Col md={6} xl={3}>
          <OrderCard
            params={{
              title: 'Total Profit',
              class: 'bg-c-red',
              icon: 'feather icon-award',
              primaryText: '$9,562',
              secondaryText: 'This Month',
              extraText: '$542'
            }}
          />
        </Col>

        <Col md={12} xl={6}>
          <Card>
            <Card.Header>
              <h5>Unique Visitor</h5>
            </Card.Header>
            <Card.Body className="ps-4 pt-4 pb-0">
              <Chart {...uniqueVisitorChart} />
            </Card.Body>
          </Card>
        </Col>
        <Col md={12} xl={6}>
          <Row>
            <Col sm={6}>
              <Card>
                <Card.Body>
                  <Row>
                    <Col sm="auto">
                      <span>Customers</span>
                    </Col>
                    <Col className="text-end">
                      <h2 className="mb-0">826</h2>
                      <span className="text-c-green">
                        8.2%
                        <i className="feather icon-trending-up ms-1" />
                      </span>
                    </Col>
                  </Row>
                  <Chart {...customerChart} />
                  <Row className="mt-3 text-center">
                    <Col>
                      <h3 className="m-0">
                        <i className="fas fa-circle f-10 mx-2 text-success" />
                        674
                      </h3>
                      <span className="ms-3">New</span>
                    </Col>
                    <Col>
                      <h3 className="m-0">
                        <i className="fas fa-circle text-primary f-10 mx-2" />
                        182
                      </h3>
                      <span className="ms-3">Return</span>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
            <Col sm={6}>
              <Card className="bg-primary text-white">
                <Card.Body>
                  <Row>
                    <Col sm="auto">
                      <span>Customers</span>
                    </Col>
                    <Col className="text-end">
                      <h2 className="mb-0 text-white">826</h2>
                      <span className="text-white">
                        8.2%
                        <i className="feather icon-trending-up ms-1" />
                      </span>
                    </Col>
                  </Row>
                  <Chart {...customerChart1} />
                  <Row className="mt-3 text-center">
                    <Col>
                      <h3 className="m-0 text-white">
                        <i className="fas fa-circle f-10 mx-2 text-success" />
                        674
                      </h3>
                      <span className="ms-3">New</span>
                    </Col>
                    <Col>
                      <h3 className="m-0 text-white">
                        <i className="fas fa-circle f-10 mx-2 text-white" />
                        182
                      </h3>
                      <span className="ms-3">Return</span>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
        <Col xs={12}>
          <Card>
            <Card.Header>
              <h5>Pending Approval Bookings</h5>
              <span className="text-muted">Bookings awaiting approval and with discount limit exceed</span>
            </Card.Header>
            <Card.Body>
              {loading ? (
                <div className="text-center">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : pendingBookings.length > 0 ? (
                <div className="table-responsive">
                  <Table hover>
                    <thead>
                      <tr>
                        <th>Booking #</th>
                        <th>Customer</th>
                        <th>Model</th>
                        <th>Booking Type</th>
                        <th>Total Amount</th>
                        <th>Status</th>
                        <th>Created Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingBookings.map((booking) => (
                        <tr key={booking._id}>
                          <td>
                            <strong>{booking.bookingNumber}</strong>
                          </td>
                          <td>{booking.customerDetails?.name}</td>
                          <td>{booking.model?.model_name}</td>
                          <td>
                            <Badge bg="info">{booking.bookingType}</Badge>
                          </td>
                          <td>{formatCurrency(booking.totalAmount)}</td>
                          <td>{getStatusBadge(booking.status)}</td>
                          <td>{formatDate(booking.createdAt)}</td>
                          <td>
                            <Button variant="outline-primary" size="sm" onClick={() => handleViewBooking(booking.id)}>
                              View Details
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-4">
                  <i className="feather icon-check-circle display-4 text-success mb-3" />
                  <h5>No pending bookings</h5>
                  <p className="text-muted">All bookings have been processed.</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <ViewBooking
        open={viewModalVisible}
        onClose={() => setViewModalVisible(false)}
        booking={selectedBooking}
        refreshData={fetchAllBookings}
      />
    </React.Fragment>
  );
};

export default DashAnalytics;
