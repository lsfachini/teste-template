import { PasswordInput } from '@atomic/atm.text-input';
import { H3 } from '@atomic/atm.typography';
import { Form, FormField } from '@atomic/obj.form';
import type * as React from 'react';

export default {
  title: 'Atomic/Atoms/PasswordInput',
  tags: ['text-input', 'password-input'],
};

export const Basic: React.FC = () => {
  return (
    <Form onSubmit={() => alert('Form submitted!')}>
      <H3>Password input</H3>
      <FormField name="password" label="Senha">
        <PasswordInput />
      </FormField>

      <button type="submit">Submit</button>
    </Form>
  );
};
