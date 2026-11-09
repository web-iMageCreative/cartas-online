<?php

$db = Database::getInstance()->getConnection();
$business_slug = $input['business_slug'] ?? null;

if (!$business_slug) {
    Response::error('El slug del negocio es requerido', 400);
}

$stmt = $db->prepare("SELECT id, name, slug, description, business_id FROM menus_with_business WHERE business_slug = ?");
$stmt->execute([$business_slug]);
$menus = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Devuelve los menús (incluso si el arreglo está vacío [])
Response::success($menus, 'Menús obtenidos correctamente');