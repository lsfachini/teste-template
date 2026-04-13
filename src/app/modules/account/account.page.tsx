import { Body, Card, Col, Divider, Grid, H1, Row } from '@atomic';
import type React from 'react';
import { NavLink, Outlet } from 'react-router';
import { AccountRoutes } from './account.routes';
import { accountStrings } from './account.strings';

const strings = accountStrings.page;

const AccountPage: React.FC = () => {
  return (
    <Grid className="intro-y">
      <Row>
        <Col xs={12} sm={4} md={3}>
          <H1>{strings.title}</H1>
          <Card noShadow>
            <Card.Item>
              <nav className="flex flex-col gap-md">
                <Body className="block">
                  <NavLink
                    to={AccountRoutes.YourAccount}
                    className={({ isActive }) => (isActive ? 'cursor-auto font-bold' : 'block')}>
                    {strings.yourAccount}
                  </NavLink>
                </Body>
                <Divider />
                <Body>
                  <NavLink
                    to={AccountRoutes.Preferences}
                    className={({ isActive }) => (isActive ? 'cursor-auto font-bold' : 'block')}>
                    {strings.preferences}
                  </NavLink>
                </Body>
              </nav>
            </Card.Item>
          </Card>
        </Col>
        <Col xs={0} sm={1} />
        <Col xs={12} sm={7} md={8}>
          <Outlet />
        </Col>
      </Row>
    </Grid>
  );
};

export default AccountPage;
