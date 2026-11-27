import {
  Stack,
  Group,
  Text,
  Paper,
  ActionIcon,
  Tooltip,
  Image,
  Box
} from '@mantine/core';
import {
  IconTrash,
  IconEdit,
  IconArrowUp,
  IconArrowDown,
  IconEye,
  IconEyeOff 
} from '@tabler/icons-react';

export default function ItemCard({
  category,
  subcategory,
  item,
  changeOrder,
  handleOpenDelete,
  handleIsActive,
  menu_slug,
  business_slug 
}) {

  const hasVariations = Array.isArray(item.variations) && item.variations.length > 0;

  return (
    <Box className="item-wrap" pos={'relative'}>
      <Paper className={`loop-element ${subcategory ? 'subitem' : 'item'} ${item.is_active ? 'active' : 'inactive'}`} radius="xl" pr="xs" shadow='md' style={{ overflow: 'hidden' }}>
        <Group justify="space-between" gap={10} align='stretch' wrap="nowrap">
          {/* Imagen / Avatar */}
          <Group gap="xs" wrap="nowrap">
            {item.image && (
              <Image src={item.image} alt={item.name} bdrs={{base: '50%', sm: '0'}} w={{base:60, sm:130}}  h={{base:60, sm:130}} fit='cover' />
            )}
          </Group>

          {/* Información del Item */}
          <Group gap="xs" wrap="nowrap" justify="flex-start" style={{ flex: 1, overflow: 'hidden' }}>
            <Stack className="item-info-stack" py="sm" style={{ overflow: 'hidden' }}>
              
              <Text fw={{base: 400, sm: 600}} fz={{base: 'xs', sm: 'sm'}} c="white" truncate>{item.name}</Text>

              {item.description && (
                <Text fz="xs" c="dimmed" truncate>
                  {item.description}
                </Text>
              )}

              {/* Si NO tiene variaciones, muestra el precio estándar */}
              {!hasVariations && item.price !== undefined && item.price !== null && (
                  <Text color="teal" c="custom.1" fz={10}>{item.price} €</Text>
              )}

              {/* CONDICIONAL: Si tiene variaciones, se renderizan aquí abajo */}
              {hasVariations && (
                <Group gap={4} wrap="wrap">
                  {item.variations.map((variant, index) => (
                    <Text key={variant.id || index} c="custom.1" fz={10} mr="sm">
                      {variant.name}: {variant.price} €
                    </Text>
                  ))}
                </Group>
              )}

              {Array.isArray(item.allergens) && item.allergens.length > 0 && (
                <Group gap={6}>
                  {item.allergens.map((allergen) => (
                    <Tooltip key={allergen.id || allergen.name} label={allergen.name} withArrow position="bottom" color="dark" size="xs" p={10}>
                      <Image src={allergen.icon} alt={allergen.name} w={{base: 18, sm: 24}} h={{base: 18, sm: 24}} style={{ opacity: 0.8, filter: 'brightness(.7) saturate(.5) contrast(3)' }} />
                    </Tooltip>
                  ))}
                </Group>
              )}

              {/* Acciones Editar y Eliminar */}
              <Group gap={10} wrap="nowrap" justify="start">
                <ActionIcon
                  size={20}
                  variant="subtle"
                  color="blue"
                  component="a"
                  href={`/${business_slug}/${menu_slug}/productos/editar/${item.id}`}
                  title="Editar"
                >
                  <IconEdit size={18} />
                </ActionIcon>
                
                <ActionIcon
                  size={20}
                  variant="subtle"
                  color="red"
                  onClick={() => handleOpenDelete(item.id)}
                  title="Eliminar"
                >
                  <IconTrash size={18} />
                </ActionIcon>
              </Group>
            </Stack>
          </Group>        

          {/* Botones de orden vertical */}
          <Stack gap="0" justify='space-between' py={6}>
            <ActionIcon className="order-arrow up" size="sm" variant="light" onClick={() => changeOrder(1, item.id, category, subcategory)}>
              <IconArrowUp size="1rem" />
            </ActionIcon>
            <ActionIcon className="order-arrow down" size="sm" variant="light" onClick={() => changeOrder(-1, item.id, category, subcategory)}>
              <IconArrowDown size="1rem" />
            </ActionIcon>
          </Stack>
        </Group>
      </Paper>
      <Group pos={'absolute'} style={{right: '40px', top: '10px'}}>
        <ActionIcon
            size={20}
            variant="subtle"
            color="red"
            onClick={() => handleIsActive(item.id, item.is_active)}
            title={ item.is_active ? "Ocultar" : "Mostrar"}
          >
          {item.is_active ? (
            <IconEye size={18} />
          ) : (
            <IconEyeOff size={18} />
          )}
        </ActionIcon>
      </Group>
    </Box>
  );
}