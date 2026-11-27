import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Container, 
  Title, 
  Stack, 
  LoadingOverlay,
  Text, 
  Box,
  Image,
  Tabs,
  Scroller
} from '@mantine/core';
import ItemsService from './ItemsService';
import MenuService from '../menus/MenusService';
import { NotificationService } from '../../shared/NotificationService';
import { ReturnButton } from '../../shared/ReturnButton';
import MenuCard  from '../menus/MenuCard';
import { AuthService } from '../users/AuthService';

export default function ItemsPublicList() {
  const [items, setItems] = useState([]);
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(false);
  const currentUser = AuthService.getCurrentUser();
  
  // Extraemos ambas variables de los parámetros de la URL
  const { business_slug, menu_slug } = useParams();

  useEffect(() => {
    const fetchItems = async (menuId) => {
      setLoading(true);
      await ItemsService.getPublicMenuItemsByMenu(menuId)
        .then((itemsData) => setItems(Array.isArray(itemsData) ? itemsData : []))
        .catch((error) => console.log(error))
        .finally (() => setLoading(false));
    }

    const fetchMenu = async () => {
      setLoading(true);
      await MenuService.getPublicMenuBySlug(menu_slug, business_slug)
        .then( async (menuData) => {
          setMenu(menuData);

          if (menuData?.id) fetchItems(menuData.id);
        })
        .catch((error) => {
          console.error(error);
          NotificationService.error(error.message, { title: 'Error al cargar la carta' });
        })
        .finally (() => setLoading(false));
    };

    if (menu_slug) fetchMenu();
  }, [menu_slug]);

  if (!menu || !items) {
    console.log(menu);
    console.log(items);
    return (
      <Text fz="xs" c="dimmed" mt={4} style={{ letterSpacing: '2px', textTransform: 'uppercase' }}>
        Cargando menú...
      </Text>
    );
  }

  return (
    <>
    <style>
      {'.bg-container{background:#f0f0f0 !important}'}
      {'.mantine-AppShell-main{padding:0 !important}'}
    </style>
    <Container p={0}  w={{base: "100%", sm:'auto'}} pos="relative">
      {currentUser && (
        <ReturnButton url={`/${business_slug}/carta/`} /> 
      )}
      <LoadingOverlay visible={loading} zIndex={1000} overlayProps={{ backgroundOpacity: 0.1, blur: 3 }} />
      
      <Image mb='md'src={menu.cover_image} />
      {/* Título Principal Restaurante */}

      <Box p='sm'>
        <Box mb="xl" ta="center">
          <Title order={1} c="custom.3" fz="xl" fw={700} style={{ letterSpacing: '1px', textTransform: 'uppercase' }}>
            {menu.business_name}
          </Title>
          <Title order={2} c="custom.2" fz="md" fw={700} style={{ letterSpacing: '1px', textTransform: 'uppercase' }}>
            {menu.name}
          </Title>
        </Box>

        {items.length === 0 && !loading ? (
          <Text ta="center" size="sm" c="gray.7">
            No hay platos disponibles en esta carta actualmente.
          </Text>
        ) : (
          <Tabs defaultValue={''+items.at(0).id}>
            <Tabs.List>
              <Scroller>
                {items.map((category) => (
                  <Tabs.Tab key={category.id} value={''+category.id} tt='uppercase' c='custom.8'>{category.name}</Tabs.Tab>
                ))}
              </Scroller>
            </Tabs.List>
            
            {items.map((category) => (
              <Tabs.Panel key={category.id} value={''+category.id}>
                {/* <Text mt='xl' fw={700} size="md" c="custom.3" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {category.name}
                </Text> */}
                {category.description && (
                  <Text fz="xs" c="gray.7" mt={8}>{category.description}</Text>
                )}

                <Box ta='center'>
                  <Stack gap={0} pt="xs">
                    {/* Ítems directos de la categoría */}
                    {category.items.length > 0 ? (
                      <>
                        {category.items.map((item) => (
                          <MenuCard key={item.id} item={item} />
                        ))}
                      </>
                    ) : (
                      (category.subcategories.length === 0 &&
                        <Text py={10} fz="xs" c="gray.6" fs="italic">
                          Sin platos asignados a esta categoría.
                        </Text>
                      )
                    )}

                    {/* Subcategorías dentro del panel */}
                    {category.subcategories.length > 0 && (
                      <Stack gap="lg">
                        {category.subcategories.map((subcategory) => (
                            <Box key={subcategory.id}>
                              <Box mb="xs">
                                <Text my='md' fw={600} fz="sm" c="custom.2" style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                  {subcategory.name}
                                </Text>
                                {subcategory.description && (
                                  <Text fz="xs" c="dimmed">{subcategory.description}</Text>
                                )}
                              </Box>

                              {subcategory.items.length > 0 ? (
                                <>
                                  {subcategory.items.map((item) => (
                                    <MenuCard key={item.id} item={item} />
                                  ))}
                                </>
                              ) : (
                                <Text py={10} fz="xs" c="gray.6" fs="italic">
                                  Sin platos asignados a esta categoría.
                                </Text>
                              )}
                            </Box>
                          )
                        )}
                      </Stack>
                    )}
                  </Stack>
                </Box>
              </Tabs.Panel>
            ))}
          </Tabs>
        )}
      </Box>
    </Container>
    </>
  );
}