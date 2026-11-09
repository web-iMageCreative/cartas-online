<?php
// includes/Auth.php

class Auth
{
    private static $secretKey;
    private static $tokenHeader = 'HTTP_X_AUTH_TOKEN'; // Header personalizado
    
    public static function init()
    {
        self::$secretKey = $_ENV['JWT_SECRET'] ?? 'tu-secret-key-muy-segura';
    }
    
    /**
     * Genera un token JWT
     */
    public static function generateToken($userId, $email)
    {
        $header = base64_encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
        
        $payload = base64_encode(json_encode([
            'user_id' => $userId,
            'email' => $email,
            'iat' => time(),
            'exp' => time() + (60 * 60 * 24 * 2), // 2 días
        ]));
        
        $signature = hash_hmac('sha256', $header . '.' . $payload, self::$secretKey, true);
        $signature = base64_encode($signature);
        
        return $header . '.' . $payload . '.' . $signature;
    }
    
    /**
     * Valida un token JWT
     */
    public static function validateToken($token)
    {
        $parts = explode('.', $token);
        
        if (count($parts) !== 3) {
            return false;
        }
        
        list($header, $payload, $signature) = $parts;
        
        $expectedSignature = base64_encode(
            hash_hmac('sha256', $header . '.' . $payload, self::$secretKey, true)
        );
        
        if ($signature !== $expectedSignature) {
            return false;
        }
        
        $payloadData = json_decode(base64_decode($payload), true);
        
        if (!isset($payloadData['exp']) || $payloadData['exp'] < time()) {
            return false;
        }
        
        return $payloadData;
    }
    
    /**
     * Obtiene el token desde el header personalizado
     */
    public static function getTokenFromHeader()
    {
        $headers = getallheaders();
        
        // Buscar en headers estándar
        $token = $headers['X-Auth-Token'] ?? 
                 $headers['x-auth-token'] ?? 
                 $_SERVER[self::$tokenHeader] ?? 
                 null;
        
        // Si no se encuentra, intentar con diferentes variantes
        if (!$token) {
            // Algunos servidores usan HTTP_X_AUTH_TOKEN
            if (isset($_SERVER['HTTP_X_AUTH_TOKEN'])) {
                $token = $_SERVER['HTTP_X_AUTH_TOKEN'];
            }
            // Otros usan X_AUTH_TOKEN
            elseif (isset($_SERVER['X_AUTH_TOKEN'])) {
                $token = $_SERVER['X_AUTH_TOKEN'];
            }
        }
        
        return $token;
    }
    
    /**
     * Obtiene el usuario autenticado
     */
    public static function getAuthenticatedUser()
    {
        $token = self::getTokenFromHeader();
        
        if (empty($token)) {
            Response::error('Token no proporcionado', 401);
        }
        
        $payload = self::validateToken($token);
        
        if (!$payload) {
            Response::error('Token inválido o expirado', 401);
        }
        
        return $payload;
    }
    
    /**
     * Obtiene el usuario autenticado (sin lanzar error)
     */
    public static function getAuthenticatedUserOrNull()
    {
        $token = self::getTokenFromHeader();
        
        if (empty($token)) {
            return null;
        }
        
        $payload = self::validateToken($token);
        
        if (!$payload) {
            return null;
        }
        
        return $payload;
    }
    
    /**
     * Verifica que el usuario tenga acceso a la entidad por id
     */
    public static function verifyBusinessAccessById($id, $userId)
    {
        $db = Database::getInstance()->getConnection();
        
        $stmt = $db->prepare("SELECT id FROM businesses WHERE id = ? AND user_id = ?");
        $stmt->execute([$id, $userId]);
        
        if (!$stmt->fetch()) {
            return false;
        }
        
        return true;
    }

    /**
     * Funciones para verificación de propiedad de los datos
     */
    public static function verifyBusinessAccessBySlug($user_id, $slug) {
        $db = Database::getInstance()->getConnection();
        
        $stmt = $db->prepare("SELECT id FROM businesses WHERE slug = ? AND user_id = ?");
        $stmt->execute([$slug, $user_id]);
        
        if (!$stmt->fetch()) {
            return false;
        }
        
        return true;
    }

    public static function verifyMenusAccessBySlug($user_id, $slug, $business_slug) {
        $db = Database::getInstance()->getConnection();
        
        $stmt = $db->prepare("SELECT id FROM menus_with_business WHERE slug = ? AND user_id = ? AND business_slug = ?");
        $stmt->execute([$slug, $user_id, $business_slug]);
        
        if (!$stmt->fetch()) {
            return false;
        }
        
        return true;
    }

    public static function verifyMenusAccessById($user_id, $id) {
        $db = Database::getInstance()->getConnection();
        
        $stmt = $db->prepare("SELECT id FROM menus_with_business WHERE id = ? AND user_id = ?");
        $stmt->execute([$id, $user_id]);
        
        if (!$stmt->fetch()) {
            return false;
        }
        
        return true;
    }

    public static function verifyCategoryAccessById($user_id, $id) {
        $db = Database::getInstance()->getConnection();
        
        $stmt = $db->prepare("SELECT id FROM menus_with_business WHERE id = ? AND user_id = ?");
        $stmt->execute([$id, $user_id]);
        
        if (!$stmt->fetch()) {
            return false;
        }
        
        return true;
    }

    /**
     * Enrutador de verificaciones
     */
    public static function verifyAccess($entity, $action, $input) {
        $userdata = self::getAuthenticatedUserOrNull();

        switch ($entity) {
            case 'businesses':
                switch ($action) {
                    case 'get':    return self::verifyBusinessAccessBySlug($userdata['user_id'], $input['slug']);
                    case 'list':   return $input['user_id'] == $userdata['user_id'];
                    case 'create': return $input['user_id'] == $userdata['user_id'];
                    case 'update': return self::verifyBusinessAccessById($input['id'], $userdata['user_id']);
                    case 'delete': return self::verifyBusinessAccessById($input['id'], $userdata['user_id']);
                    default: return true;
                }
            case 'menus':
                switch($action) {
                    case 'get-by-slug': return self::verifyMenusAccessBySlug($userdata['user_id'], $input['slug'], $input['business_slug']);
                    case 'get':         return self::verifyMenusAccessById($userdata['user_id'], $input['id']);
                    case 'list':        return self::verifyBusinessAccessBySlug($userdata['user_id'], $input['business_slug']);
                    case 'create':      return self::verifyBusinessAccessBySlug($userdata['user_id'], $input['business_slug']);
                    case 'update':      return self::verifyMenusAccessById($userdata['user_id'], $input['id']);
                    case 'delete':      return self::verifyMenusAccessById($userdata['user_id'], $input['id']);
                    default: return true;
                }
            case 'categories':
                switch($action) {
                    case 'get':            return self::verifyMenusAccessBySlug($userdata['user_id'], $input['menu_slug'], $input['business_slug']);
                    case 'get-by-menu-id': return self::verifyMenusAccessBySlug($userdata['user_id'], $input['menu_slug'], $input['business_slug']);
                    case 'delete':         return self::verifyMenusAccessBySlug($userdata['user_id'], $input['menu_slug'], $input['business_slug']);
                    default: return true;
                }
            case 'items':
                switch($action) {
                    case 'delete': return self::verifyMenusAccessBySlug($userdata['user_id'], $input['menu_slug'], $input['business_slug']);
                    default: return true;
                }
            default: return true;
        }
    }
}

Auth::init();