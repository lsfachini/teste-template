import { Badge } from '@atomic/atm.badge';
import { Button } from '@atomic/atm.button';
import { Card } from '@atomic/atm.card';
import { Pagination } from '@atomic/atm.pagination';
import { H1 } from '@atomic/atm.typography';
import { OrderBy } from '@atomic/mol.order-by';
import { Table, TBody, TD, TH, THead, TR } from '@atomic/mol.table';
import { Col, Grid, Row } from '@atomic/obj.grid';
import { Separator } from '@atomic/obj.separator';
import React from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
}

const mockUsers: User[] = [
  { id: 1, name: 'João Silva', email: 'joao@example.com', role: 'Admin', status: 'active' },
  { id: 2, name: 'Maria Santos', email: 'maria@example.com', role: 'Editor', status: 'active' },
  { id: 3, name: 'Pedro Oliveira', email: 'pedro@example.com', role: 'Viewer', status: 'inactive' },
  { id: 4, name: 'Ana Costa', email: 'ana@example.com', role: 'Editor', status: 'pending' },
  { id: 5, name: 'Carlos Lima', email: 'carlos@example.com', role: 'Viewer', status: 'active' },
];

const statusConfig = {
  active: { color: 'success' as const, label: 'Ativo' },
  inactive: { color: 'neutral' as const, label: 'Inativo' },
  pending: { color: 'secondary' as const, label: 'Pendente' },
};

export const ListingExamplePage: React.FC = () => {
  const [page, setPage] = React.useState(1);
  const [nameSort, setNameSort] = React.useState<number>(0);
  const [statusSort, setStatusSort] = React.useState<number>(0);

  const sortBy: Record<number, string> = {
    0: 'none',
    1: 'asc',
    2: 'desc',
  };

  return (
    <Grid>
      <Row className="intro-y">
        <Col xs={6}>
          <H1>Listagem de usuários</H1>
        </Col>
        <Col xs={6} className="flex items-center justify-end">
          <Button variant="primary" size="sm">
            Novo usuário
          </Button>
        </Col>
      </Row>

      <Row className="intro-y">
        <Col xs={12}>
          <Card>
            <Table>
              <THead>
                <TR>
                  <TH className="text-left">
                    <OrderBy order={sortBy[nameSort % 3]} onTap={() => setNameSort(nameSort + 1)}>
                      Nome
                    </OrderBy>
                  </TH>
                  <TH className="text-left">Email</TH>
                  <TH className="text-left">Função</TH>
                  <TH className="text-left">
                    <OrderBy order={sortBy[statusSort % 3]} onTap={() => setStatusSort(statusSort + 1)}>
                      Status
                    </OrderBy>
                  </TH>
                  <TH className="text-right">Ações</TH>
                </TR>
              </THead>
              <TBody>
                {mockUsers.map(user => (
                  <TR key={user.id} className="intro-y">
                    <TD className="text-left">{user.name}</TD>
                    <TD className="text-left">{user.email}</TD>
                    <TD className="text-left">{user.role}</TD>
                    <TD className="text-left">
                      <Badge color={statusConfig[user.status].color} size="sm">
                        {statusConfig[user.status].label}
                      </Badge>
                    </TD>
                    <TD className="text-right">
                      <Button link size="sm">
                        Editar
                      </Button>
                    </TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </Card>
          <Separator />
          <Pagination current={page} total={10} siblingCount={2} onPageChange={pg => setPage(pg)} />
        </Col>
      </Row>
    </Grid>
  );
};
