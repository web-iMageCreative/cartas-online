import { useEffect, useState } from 'react';
import { useDisclosure } from '@mantine/hooks';
import { useParams, Link } from 'react-router-dom';
import { Container, Title, Stack, LoadingOverlay, Card, Group, Button, UnstyledButton, Text, Box, Modal } from '@mantine/core';
import { IconEye, IconEdit, IconTrash, IconFilePlus, IconSitemap, IconDownload } from '@tabler/icons-react';
import MenusServices from './MenusService';
import BusinessesServices from '../businesses/BusinessesService';
import { NotificationService } from '../../shared/NotificationService';
import { QRCode, useQRCodeDownload } from '@gfazioli/mantine-qr-code';


export default function MenusList({ businessSlug }) {
  const appURL = import.meta.env.APP_URL;
  const params = useParams();
  const { ref, download } = useQRCodeDownload();
  const business_slug = params?.business_slug || businessSlug;

  const [menus, setMenus] = useState([]);
  const [businessName, setBusinessName] = useState('');
  const [loading, setLoading] = useState(false);
  const [menuToDelete, setMenuToDelete] = useState(null); //cambio
  const [opened, { open, close }] = useDisclosure(false);

  const handleDeleteMenu = (menuId) => {
    setMenuToDelete(menuId);
    open();
  };

  useEffect(() => {
    if (!business_slug) return;

    const fetchMenus = async () => {
      setLoading(true);
      await BusinessesServices.getBusinessNameBySlug(business_slug)
        .then((nameData) => setBusinessName(nameData))
        .catch((error) => {
          NotificationService.error(error.message, {
            title: 'Error cargando Nombre del Negocio',
          });
        }); 

      await MenusServices.listMenu(business_slug)
        .then((menusData) => setMenus(menusData))
        .catch((error) => {
          NotificationService.info(error.message, {
            title: 'No hay datos de menús',
          });
        })
        .finally(() => setLoading(false));
    }

    fetchMenus();

  }, [business_slug]);


  const confirmDeleteMenu = async () => {
    setLoading(true);

    await MenusServices.deleteMenu(menuToDelete)
      .then(() => {
        NotificationService.success('Menú eliminado correctamente');
    
        setMenus((currentMenus) =>
          currentMenus.filter((menu) => menu.id !== menuToDelete)
        );

        close();
        setMenuToDelete(null);
      })
      .catch((error) => {
        NotificationService.error(error.message, {
          title: 'Error eliminando el menú',
        });
      })
      .finally(() => setLoading(false));
  };

  const handleDownloadPNG = (name) => {
    download({
      name: name,
      mimeType: 'image/png',
    });
  };


  return (
    <Container p={0} w={{base: "100%", sm:'auto'}} pos="relative">
      <LoadingOverlay visible={loading} zIndex={1000} overlayProps={{ backgroundOpacity: 0, blur: 2 }} />
      <Title order={3} c="custom.0" ta="center" mb="lg">
        Menús de {businessName}
      </Title>
      <Button
        bg='custom.5'
        mb="xl"
        variant="outline"
        fullWidth
        leftSection={<IconFilePlus size={18} />} ta="center" fz="xs" component={Link} to={`/${business_slug}/menus/crear`}>Crear nuevo menu</Button>


      <Stack gap="md">
        {menus.map((menu) => (
          <Card key={menu.id} shadow="sm" padding="lg" withBorder>
            <Card.Section>
              <Group justify="flex-start" wrap='nowrap' p='0'>
                <QRCode
                  ref={ref}
                  value={`${appURL}/${business_slug}/carta/${menu.slug}/`} 
                  size="xs"
                  w={80}
                  color="custom.3" 
                  dotStyle="square"
                  download=""
                />
                <Box w='calc(100% - 80px)'>
                  <Text fz={{base: 'md', sm: 'lg'}} mb="xs" fw={500}>{menu.name}</Text>
                  <Text fz={{base: 'xs', sm: 'md'}} c="dimmed">
                    {menu.description}
                  </Text>
                </Box>
              </Group>
            </Card.Section>

            <Card.Section bg="custom.5">
              <Group px="md" align="start" justify="space-around" my="md" wrap='nowrap'>
                <UnstyledButton ta="center" fz={{base:'11px', sm:"xs"}} component={Link} to={`/${business_slug}/${menu.slug}/productos`}><IconEye /><br />Ver</UnstyledButton>
                <UnstyledButton ta="center" fz={{base:'11px', sm:"xs"}} component="a" onClick={() => handleDownloadPNG(menu.name)}><IconDownload /><br />Código QR</UnstyledButton>
                <UnstyledButton ta="center" fz={{base:'11px', sm:"xs"}} component={Link} to={`/${business_slug}/${menu.slug}/categorias`}><IconSitemap /><br />Categorías</UnstyledButton>
                <UnstyledButton ta="center" fz={{base:'11px', sm:"xs"}} component={Link} to={`/${business_slug}/${menu.slug}/editar`}><IconEdit /><br />Editar</UnstyledButton>
                <UnstyledButton ta="center" fz={{base:'11px', sm:"xs"}} component="a" onClick={() => handleDeleteMenu(menu.id)}><IconTrash /><br />Eliminar</UnstyledButton>
              </Group>
            </Card.Section>
          </Card>
        ))}
      </Stack>

      <Modal opened={opened} onClose={close} title="Confirmar eliminación" centered>
        <Text size="sm">¿Estás seguro de que deseas eliminar este menú?</Text>
        <Group mt="md" justify="flex-end">
          <Button variant="default" onClick={close}>Cancelar</Button>
          <Button color="red" onClick={confirmDeleteMenu}>Eliminar</Button>
        </Group>
      </Modal>

    </Container>
  );
}