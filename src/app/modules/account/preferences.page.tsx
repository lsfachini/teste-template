import { useTheme } from '@app/core/theme';
import { Card, Flex, H2, InputLabel, SwitchInput } from '@atomic';
import type React from 'react';
import { accountStrings } from './account.strings';

const strings = accountStrings.preferences;

const PreferencesPage: React.FC = () => {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <>
      <H2>{strings.title}</H2>
      <Card>
        <Card.Item>
          <Flex vAlign="center">
            <SwitchInput id={1} ariaLabel={strings.toggleDarkMode} onChange={setDarkMode} checked={darkMode} />
            <InputLabel>{strings.darkMode}</InputLabel>
          </Flex>
        </Card.Item>
      </Card>
    </>
  );
};

export default PreferencesPage;
