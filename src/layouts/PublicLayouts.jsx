import {
  AppShell,
  Center
//   Burger,
//   Button,
//   Group,
//   Stack,
//   Text,
} from '@mantine/core';
// import { useDisclosure } from '@mantine/hooks';
import { Outlet } from 'react-router-dom';
import { AuthService } from '../entities/users/AuthService';
import PrivateLayout from './PrivateLayouts';

export default function PublicLayout() {
  const user = AuthService.getCurrentUser();

  return (
    <>
      {user ? (
        <PrivateLayout />
      ) : (
        <AppShell w={{base: "100%", sm: '600px'}}>
          <AppShell.Main p='md' fz="sm" maw={'550px'}>
            <Center display="flex">
              <Outlet />
            </Center>
          </AppShell.Main>
        </AppShell>
      )}
    </>
  );
}