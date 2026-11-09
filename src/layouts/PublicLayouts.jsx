// import {
//   AppShell,
//   Burger,
//   Button,
//   Group,
//   Stack,
//   Text,
// } from '@mantine/core';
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
        <Outlet />
      )}
    </>
  );
}