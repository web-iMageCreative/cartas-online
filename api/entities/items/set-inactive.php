<?php

$db = Database::getInstance()->getConnection();

$id = $input['id'] ?? $params['id'] ?? null;
$is_active = $input['is_active'] ?? $params['is_active'] ?? null;

if ($is_active == 1) {
    $is_active = true;
} else {
    $is_active = false;
}

if (!$id) {
    Response::error('El ID del plato es obligatorio', 400);
}

try {
    // Eliminar el plato
    $stmt = $db->prepare('UPDATE items SET is_active = ? WHERE id = ?');
    $executed = $stmt->execute([!$is_active, $id]);

    if ($executed && $stmt->rowCount() > 0) {
        Response::success([], 'Producto modificado con éxito');
    } else {
        Response::error('No se ha podido modificar el producto', 500);
    }
} catch (Exception $e) {
    Response::error('Error al modificar el producto: ' . $e->getMessage(), 500);
}