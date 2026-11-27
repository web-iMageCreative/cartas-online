<?php

$db = Database::getInstance()->getConnection();

$id = $input['id'] ?? $params['id'] ?? null;

if (!$id) {
    Response::error('El ID del plato es obligatorio', 400);
}

try {
    // Eliminar el plato
    $stmt = $db->prepare('DELETE FROM items WHERE id = ?');
    $executed = $stmt->execute([$id]);

    if ($executed && $stmt->rowCount() > 0) {
        Response::success([], 'Plato eliminado exitosamente');
    } else {
        Response::error('No se ha podido eliminar el producto', 500);
    }
} catch (Exception $e) {
    Response::error('Error al eliminar el producto: ' . $e->getMessage(), 500);
}