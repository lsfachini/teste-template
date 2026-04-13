import { ThemeProvider } from '@app/core/theme';
import { FlashMessageContainer } from '@atomic/mol.flash-message-container/flash-message-container.component';

import { RootRouter } from './root.router';

const App = () => {
  return (
    <ThemeProvider>
      <RootRouter />
      <FlashMessageContainer renderPortal />
    </ThemeProvider>
  );
};

export default App;
