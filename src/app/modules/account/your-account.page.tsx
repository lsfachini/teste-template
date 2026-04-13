import { Button, Card, Form, FormField, H2, Separator, TextInput } from '@atomic';

import * as Validators from '@atomic/obj.form/validators';
import type React from 'react';
import { accountStrings } from './account.strings';

const strings = accountStrings.yourAccount;

interface YourAccountFormData {
  username: string;
}

const YourAccountPage: React.FC = () => {
  const handleSubmit = (_formData: YourAccountFormData) => {
    // TODO: Implement username update
  };

  return (
    <>
      <H2>{strings.title}</H2>
      <Card>
        <Card.Item>
          <Form onSubmit={handleSubmit}>
            <FormField<YourAccountFormData>
              name="username"
              label={strings.usernameLabel}
              validators={[Validators.RequiredValidator()]}>
              <TextInput autoComplete="username" />
            </FormField>
            <Separator />

            <Button variant="primary" type="submit" expanded>
              {strings.saveButton}
            </Button>
          </Form>
        </Card.Item>
      </Card>
    </>
  );
};

export default YourAccountPage;
