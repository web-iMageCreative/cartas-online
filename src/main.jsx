import { createRoot } from 'react-dom/client'
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import './index.css'
import App from './App.jsx'
import { theme } from './theme/theme';
import { Box } from '@mantine/core';
import '@mantine/core/styles.css';
import '@gfazioli/mantine-qr-code/styles.css';
import appBackground from './assets/imgs/app-bg.jpg';

createRoot(document.getElementById('root')).render(
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <Notifications position="bottom-center" />
      <Box 
        className='bg-container'
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '100vh',
          backgroundImage: `url(${appBackground})`,
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          border: 'none',
        }}
      >
        <App />
      </Box>
    </MantineProvider>
)