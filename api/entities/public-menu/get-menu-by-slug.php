<?php

$db = Database::getInstance()->getConnection();

$slug = $input['slug'] ?? null;
$business_slug = $input['business_slug'] ?? null;

if (!$slug) {
    Response::error('El Slug del menú es obligatorio', 400);
}

$stmt = $db->prepare('SELECT id, slug, name, description, business_id, business_name, cover_image FROM menus_with_business WHERE slug = ? AND business_slug = ? LIMIT 1');
$stmt->execute([$slug, $business_slug]);
$menu = $stmt->fetch();

if (!$menu) {
    Response::error('Menú no encontrado', 404);
}

Response::success([$menu], 'Menú obtenido correctamente');