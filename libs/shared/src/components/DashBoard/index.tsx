'use client';

import { Col, Row } from 'react-bootstrap';
import { DashboardItem, DashboardLabels } from './types';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import DashboardCard from './DashboardCard';
import LoadingSpinner from '../LoadingSpinner';
import { ROLES } from '@/features/authentication/types';
import { useGetDashboardDataQuery } from '@/service/dashboardApi';
import { useAppSelector } from 'hooks/storeHook';

const Dashboard = ({ role }: { role: ROLES }) => {
  const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);

  const { data, isLoading } = useGetDashboardDataQuery(
    {
      url: APIS_ENDPOINTS.dashboard,
    },
    {
      skip: !isLoggedIn,
      refetchOnMountOrArgChange: true,
    },
  );

  return isLoading ? (
    <LoadingSpinner extraClass="listing-spinner" />
  ) : (
    <Row>
      {data?.data?.dashboard.map((item: DashboardItem) => {
        return (
          <Col md={4} key={item?.label}>
            <DashboardCard
              label={DashboardLabels[item?.label]?.label}
              value={Number(item?.value)}
              symbol={DashboardLabels[item?.label]?.symbol}
            />
          </Col>
        );
      })}
    </Row>
  );
};

export default Dashboard;
