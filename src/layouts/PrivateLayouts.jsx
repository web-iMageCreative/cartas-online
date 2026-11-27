import {
  AppShell,
  // Burger,
  Button,
  Group,
  Text,
  Center,
  Box
} from '@mantine/core';
// import { useDisclosure } from '@mantine/hooks';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { AuthService } from '../entities/users/AuthService';
import { IconPower } from '@tabler/icons-react';

export default function PrivateLayout() {
  // const [opened, { toggle }] = useDisclosure();
  const location = useLocation();
  const outlet = useOutlet();

  const handleLogout = async () => {
    await AuthService.logout();
  }

  return (
    <AppShell
      w={{base: "100%", sm: '600px'}}
      header={{ height: 60, width: '100%' }}
      // navbar={{ width: 240, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between" wrap='nowrap'>
          <Group>
            {/* <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            /> */}
            <Box>
              <Text fw={500} size="28px" c="custom.1" ff='Lobster, sans-serif'>
                Kamarero.es
              </Text>
              <Text fw={300} size="xs" c="custom.0">
                Cartas Online para bares y restaurantes
              </Text>
            </Box>
          </Group>

          <Button variant="default" onClick={handleLogout} hidden={true} visibleFrom='sm'>
            Cerrar sesión
          </Button>
          <Button variant="default" size='xs' onClick={handleLogout} hiddenFrom='sm' orientation='vertical'>
            <IconPower size="20px"/>
          </Button>
        </Group>
      </AppShell.Header>

      {/* <AppShell.Navbar p="md">
        <Stack gap="sm">
          <Button variant="subtle" justify="flex-start" onClick={() => navigate('/inicio')}>
            Dashboard
          </Button>
          <Button variant="subtle" justify="flex-start" onClick={() => navigate('/negocios/')}>
            Negocios
          </Button>
        </Stack>
      </AppShell.Navbar> */}

      <AppShell.Main fz="sm" maw={'550px'}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${location.pathname}${location.search}`}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            style={{ width: '100%', overflow: 'hidden' }}
          >
            <Center display="flex">
              {outlet}
            </Center>
          </motion.div>
        </AnimatePresence>
      </AppShell.Main>
    </AppShell>
  );
}