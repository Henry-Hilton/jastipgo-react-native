<?php
// Starts PHP mode.

// Source comment. Editing it updates the explanation only.
// Dispatch JSON actions. Keep authorization and transactions on the server so direct API calls follow the same rules as the app.

// Disables PHP scalar coercion in typed calls where strict types apply. Removing it allows some strings and numbers to be coerced.
declare(strict_types=1);
// Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
require_once __DIR__ . '/core.php';

// Assigns charset from the expression shown. Edits change the value passed to later logic in this scope.
header('Content-Type: application/json; charset=utf-8');
// Sets caching behavior. Changing lifetime or cacheability affects how soon clients see updates and whether intermediaries cache the response.
header('Cache-Control: no-store');
// Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
header('X-Content-Type-Options: nosniff');
// Controls cross-origin browser requests. Removing the required origin, method or headers can break the Expo web app while native requests still work.
header('Access-Control-Allow-Origin: *');
// Selects the buyer or seller mode for the request. Changing the header or role values must match the client and PHP role checks.
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Role');
// Controls cross-origin browser requests. Removing the required origin, method or headers can break the Expo web app while native requests still work.
header('Access-Control-Allow-Methods: POST, OPTIONS');
// Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    exit;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
try {
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Gunakan POST.', 405);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Assigns raw from the expression shown. Edits change the value passed to later logic in this scope.
    $raw = file_get_contents('php://input');
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (strlen($raw) > 8500000) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Permintaan terlalu besar.', 413);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Assigns data from the expression shown. Edits change the value passed to later logic in this scope.
    $data = json_decode($raw, true, 32, JSON_THROW_ON_ERROR);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!is_array($data)) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('JSON tidak valid.');
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Assigns action from the expression shown. Edits change the value passed to later logic in this scope.
    $action = text($data, 'action', 40);
    // Assigns result from the expression shown. Edits change the value passed to later logic in this scope.
    $result = dispatch($action, $data);
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    echo json_encode(['result' => 'success', 'data' => $result], JSON_THROW_ON_ERROR);
// Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
} catch (ApiError $error) {
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    http_response_code($error->status);
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    echo json_encode(['result' => 'error', 'message' => $error->getMessage()]);
// Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
} catch (JsonException $error) {
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    http_response_code(400);
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    echo json_encode(['result' => 'error', 'message' => 'JSON tidak valid.']);
// Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
} catch (Throwable $error) {
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    error_log((string)$error);
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    http_response_code(500);
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    echo json_encode(['result' => 'error', 'message' => 'Server gagal memproses permintaan. Coba lagi.']);
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines dispatch. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function dispatch(string $action, array $data): mixed
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if ($action === 'register' || $action === 'login') {
        // Assigns email from the expression shown. Edits change the value passed to later logic in this scope.
        $email = strtolower(text($data, 'email', 190));
        // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
            fail('Email tidak valid.');
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        }
        // Assigns password from the expression shown. Edits change the value passed to later logic in this scope.
        $password = $data['password'] ?? null;
        // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
        if (!is_string($password) || $password === '' || strlen($password) > 72) {
            // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
            fail('Password harus 1 sampai 72 byte.');
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        }
        // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
        if ($action === 'register') {
            // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
            if (strlen($password) < 8) {
                // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                fail('Password minimal 8 karakter.');
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Assigns name from the expression shown. Edits change the value passed to later logic in this scope.
            $name = text($data, 'name', 100);
            // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
            try {
                // Hashes a password or verifies a candidate against the stored hash. Changing the storage or verification scheme requires migrating existing credentials.
                query('INSERT INTO users(name,email,password_hash) VALUES(?,?,?)', [$name, $email, password_hash($password, PASSWORD_DEFAULT)]);
            // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
            } catch (PDOException $error) {
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($error->getCode() === '23000') {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Email sudah terdaftar.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                throw $error;
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        }
        // SQL reads rows from users. Changing columns, conditions or parameters changes which records the operation reads or writes.
        $user = one('SELECT * FROM users WHERE email=?', [$email]);
        // Hashes a password or verifies a candidate against the stored hash. Changing the storage or verification scheme requires migrating existing credentials.
        if (!$user || !password_verify($password, $user['password_hash'])) {
            // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
            fail('Email atau password salah.', 401);
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        }
        // Assigns token from the expression shown. Edits change the value passed to later logic in this scope.
        $token = bin2hex(random_bytes(32));
        // SQL adds rows to sessions. Changing columns, conditions or parameters changes which records the operation reads or writes.
        query('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,DATE_ADD(NOW(),INTERVAL 30 DAY))', [hash('sha256', $token), $user['id']]);
        // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
        unset($user['password_hash']);
        // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
        return ['user' => $user, 'token' => $token];
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }

    // Assigns user from the expression shown. Edits change the value passed to later logic in this scope.
    $user = currentUser();
    // Assigns uid from the expression shown. Edits change the value passed to later logic in this scope.
    $uid = (int)$user['id'];
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    switch ($action) {
        // Routes this action to return the authenticated user. Changing its string must match every client caller.
        case 'me': return $user;
        // Routes this action to invalidate the current bearer token. Changing its string must match every client caller.
        case 'logout':
            // Passes or reads the bearer token used to identify the caller. Changing the header or token format must be coordinated across the client, web server and PHP.
            query('DELETE FROM sessions WHERE token_hash=?', [hash('sha256', substr($_SERVER['HTTP_AUTHORIZATION'], 7))]);
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return [];
        // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
        case 'categories': return query('SELECT * FROM categories ORDER BY id')->fetchAll();
        // Routes this action to load active products using name, destination, category or favorite filters. Changing its string must match every client caller.
        case 'catalog':
            // Uses the current calendar date or sets its timezone. Changing the timezone shifts trip availability and check-in cutoffs around midnight.
            $where = "t.status IN ('open','live') AND t.return_date>=CURRENT_DATE";
            // Assigns params from the expression shown. Edits change the value passed to later logic in this scope.
            $params = [];
            // Assigns key from the expression shown. Edits change the value passed to later logic in this scope.
            foreach (['name' => 'p.name', 'destination' => "CONCAT(t.name,' ',t.destination)"] as $key => $column) {
                // Assigns value from the expression shown. Edits change the value passed to later logic in this scope.
                $value = text($data, $key, 150, false);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($value !== '') {
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    $where .= " AND $column LIKE ?";
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    $params[] = '%' . $value . '%';
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
            if (!empty($data['category_id'])) {
                // Assigns product_id from the expression shown. Edits change the value passed to later logic in this scope.
                $where .= ' AND EXISTS(SELECT 1 FROM product_categories pc WHERE pc.product_id=p.id AND pc.category_id=?)';
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                $params[] = integer($data, 'category_id', 1, 6);
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
            if (!empty($data['favorites'])) {
                // Assigns product_id from the expression shown. Edits change the value passed to later logic in this scope.
                $where .= ' AND EXISTS(SELECT 1 FROM favorites f WHERE f.product_id=p.id AND f.user_id=?)';
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                $params[] = $uid;
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return productRows($where, $params, $uid);
        // Routes this action to load one product and buyer reviews. Changing its string must match every client caller.
        case 'product':
            // Assigns products from the expression shown. Edits change the value passed to later logic in this scope.
            $products = productRows('p.id=?', [integer($data, 'id')], $uid);
            // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
            if (!$products) {
                // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                fail('Barang tidak ditemukan.', 404);
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Assigns product from the expression shown. Edits change the value passed to later logic in this scope.
            $product = $products[0];
            // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
            $product['reviews'] = query('SELECT r.*,u.name AS buyer_name FROM reviews r JOIN orders o ON o.id=r.order_id JOIN users u ON u.id=o.buyer_id JOIN order_items oi ON oi.order_id=o.id WHERE oi.product_id=? ORDER BY r.created_at DESC', [$product['id']])->fetchAll();
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return $product;
        // Routes this action to insert or remove the user’s saved product. Changing its string must match every client caller.
        case 'favorite':
            // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
            $id = integer($data, 'product_id');
            // SQL reads rows from products. Changing columns, conditions or parameters changes which records the operation reads or writes.
            if (!one('SELECT id FROM products WHERE id=?', [$id])) {
                // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                fail('Barang tidak ditemukan.', 404);
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
            if (!empty($data['enabled'])) {
                // SQL adds rows to favorites. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('INSERT IGNORE INTO favorites(user_id,product_id) VALUES(?,?)', [$uid,$id]);
            // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
            } else {
                // SQL removes rows from favorites. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('DELETE FROM favorites WHERE user_id=? AND product_id=?', [$uid,$id]);
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return [];
        // Routes this action to list active trips or trips owned by the signed-in seller. Changing its string must match every client caller.
        case 'trips':
            // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
            if (!empty($data['mine'])) {
                // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
                return query('SELECT t.*,u.name AS owner_name FROM trips t JOIN users u ON u.id=t.owner_id WHERE t.owner_id=? ORDER BY t.id DESC', [$uid])->fetchAll();
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Uses the current calendar date or sets its timezone. Changing the timezone shifts trip availability and check-in cutoffs around midnight.
            return query("SELECT t.*,u.name AS owner_name FROM trips t JOIN users u ON u.id=t.owner_id WHERE t.status IN ('open','live') AND t.return_date>=CURRENT_DATE ORDER BY t.departure,t.id DESC")->fetchAll();
        // Routes this action to load trip products, requests and location history. Changing its string must match every client caller.
        case 'trip':
            // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
            $id = integer($data, 'id');
            // SQL reads rows from trips. Changing columns, conditions or parameters changes which records the operation reads or writes.
            $trip = one('SELECT t.*,u.name AS owner_name FROM trips t JOIN users u ON u.id=t.owner_id WHERE t.id=?', [$id]);
            // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
            if (!$trip) {
                // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                fail('Trip tidak ditemukan.', 404);
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Assigns trip_id from the expression shown. Edits change the value passed to later logic in this scope.
            $trip['products'] = productRows('p.trip_id=?', [$id], $uid);
            // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
            $trip['checkins'] = query('SELECT * FROM checkins WHERE trip_id=? ORDER BY id DESC', [$id])->fetchAll();
            // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
            $trip['requests'] = query('SELECT r.*,u.name AS buyer_name FROM requests r JOIN users u ON u.id=r.buyer_id WHERE r.trip_id=?' . ((int)$trip['owner_id'] === $uid ? '' : ' AND r.buyer_id=?') . ' ORDER BY r.id DESC', (int)$trip['owner_id'] === $uid ? [$id] : [$id,$uid])->fetchAll();
            // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
            if ((int)$trip['owner_id'] === $uid) {
                // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
                $trip['summary'] = query("SELECT oi.product_id,oi.name,SUM(oi.quantity) AS quantity,SUM(oi.quantity*oi.price) AS total FROM order_items oi JOIN orders o ON o.id=oi.order_id WHERE o.trip_id=? GROUP BY oi.product_id,oi.name ORDER BY oi.name", [$id])->fetchAll();
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return $trip;
        // Routes this action to create or edit a trip owned by the seller. Changing its string must match every client caller.
        case 'save_trip':
            // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
            requireRole('jastiper');
            // Assigns name from the expression shown. Edits change the value passed to later logic in this scope.
            $name = text($data, 'name');
            // Assigns destination from the expression shown. Edits change the value passed to later logic in this scope.
            $destination = text($data, 'destination');
            // Assigns departure from the expression shown. Edits change the value passed to later logic in this scope.
            $departure = dateValue($data, 'departure');
            // Assigns return from the expression shown. Edits change the value passed to later logic in this scope.
            $return = dateValue($data, 'return_date');
            // Uses the current calendar date or sets its timezone. Changing the timezone shifts trip availability and check-in cutoffs around midnight.
            if ($return < $departure || $return < date('Y-m-d')) {
                // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                fail('Periksa rentang tanggal trip.');
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid, $name, $destination, $departure, $return) {
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if (!empty($data['id'])) {
                    // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
                    $id = integer($data, 'id');
                    // Loads a trip scoped to its owner and can lock the row for a write. Changing the user ID or lock flag changes authorization or concurrency guarantees.
                    $trip = ownTrip($id, $uid, true);
                    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                    if ($trip['status'] === 'finished') {
                        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                        fail('Trip selesai tidak dapat diedit.');
                    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                    }
                    // Uses the current calendar date or sets its timezone. Changing the timezone shifts trip availability and check-in cutoffs around midnight.
                    if ($trip['status'] === 'live' && $departure > date('Y-m-d')) {
                        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                        fail('Tanggal berangkat trip live tidak dapat di masa depan.');
                    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                    }
                    // SQL writes columns in trips. Changing columns, conditions or parameters changes which records the operation reads or writes.
                    query('UPDATE trips SET name=?,destination=?,departure=?,return_date=? WHERE id=?', [$name,$destination,$departure,$return,$id]);
                // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
                } else {
                    // SQL adds rows to trips. Changing columns, conditions or parameters changes which records the operation reads or writes.
                    query('INSERT INTO trips(owner_id,name,destination,departure,return_date) VALUES(?,?,?,?,?)', [$uid,$name,$destination,$departure,$return]);
                    // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
                    $id = (int)db()->lastInsertId();
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return ['id' => $id];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to move an owned trip through the allowed lifecycle. Changing its string must match every client caller.
        case 'trip_status':
            // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
            requireRole('jastiper');
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid) {
                // Loads a trip scoped to its owner and can lock the row for a write. Changing the user ID or lock flag changes authorization or concurrency guarantees.
                $trip = ownTrip(integer($data, 'id'), $uid, true);
                // Assigns status from the expression shown. Edits change the value passed to later logic in this scope.
                $status = text($data, 'status', 20);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($trip['status'] === $status) {
                    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                    return [];
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($status === 'live' && $trip['status'] === 'open') {
                    // Uses the current calendar date or sets its timezone. Changing the timezone shifts trip availability and check-in cutoffs around midnight.
                    if (date('Y-m-d') < $trip['departure'] || date('Y-m-d') > $trip['return_date']) {
                        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                        fail('Trip hanya dapat live pada tanggal perjalanannya.');
                    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                    }
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                } elseif (!($status === 'finished' && $trip['status'] === 'live')) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Perubahan status trip tidak valid.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // SQL writes columns in trips. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('UPDATE trips SET status=? WHERE id=?', [$status,$trip['id']]);
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return [];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to create or edit an owned product and update its categories. Changing its string must match every client caller.
        case 'save_product':
            // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
            requireRole('jastiper');
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid) {
                // Loads a trip scoped to its owner and can lock the row for a write. Changing the user ID or lock flag changes authorization or concurrency guarantees.
                $trip = ownTrip(integer($data, 'trip_id'), $uid, true);
                // Checks that the trip is available for the action. Relaxing status or date rules can accept sales or requests outside the trip window.
                activeTrip($trip);
                // Assigns name from the expression shown. Edits change the value passed to later logic in this scope.
                $name = text($data, 'name');
                // Assigns description from the expression shown. Edits change the value passed to later logic in this scope.
                $description = text($data, 'description', 5000);
                // Assigns price from the expression shown. Edits change the value passed to later logic in this scope.
                $price = integer($data, 'price');
                // Assigns stock from the expression shown. Edits change the value passed to later logic in this scope.
                $stock = integer($data, 'stock', 0, 100000);
                // Assigns photo from the expression shown. Edits change the value passed to later logic in this scope.
                $photo = ownedImage(text($data, 'photo', 255, false), $uid);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($photo === '') {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Foto barang wajib diunggah.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if (!empty($data['id'])) {
                    // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
                    $id = integer($data, 'id');
                    // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                    $existing = one('SELECT * FROM products WHERE id=? FOR UPDATE', [$id]);
                    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                    if (!$existing || (int)$existing['trip_id'] !== (int)$trip['id']) {
                        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                        fail('Barang tidak dapat diakses.', 403);
                    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                    }
                    // SQL writes columns in products. Changing columns, conditions or parameters changes which records the operation reads or writes.
                    query('UPDATE products SET name=?,description=?,price=?,stock=?,photo=? WHERE id=?', [$name,$description,$price,$stock,$photo,$id]);
                // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
                } else {
                    // SQL adds rows to products. Changing columns, conditions or parameters changes which records the operation reads or writes.
                    query('INSERT INTO products(trip_id,name,description,price,stock,photo) VALUES(?,?,?,?,?,?)', [$trip['id'],$name,$description,$price,$stock,$photo]);
                    // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
                    $id = (int)db()->lastInsertId();
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                productCategories($id, $data['category_ids'] ?? []);
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return ['id' => $id];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to send a buyer request to a seller. Changing its string must match every client caller.
        case 'request':
            // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
            requireRole('penitip');
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid) {
                // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                $trip = one('SELECT * FROM trips WHERE id=? FOR UPDATE', [integer($data, 'trip_id')]);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if (!$trip) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Trip tidak ditemukan.', 404);
                // Checks that the trip is available for the action. Relaxing status or date rules can accept sales or requests outside the trip window.
                } activeTrip($trip);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ((int)$trip['owner_id'] === $uid) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Pilih trip milik jastiper lain.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // SQL adds rows to requests. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('INSERT INTO requests(trip_id,buyer_id,name,description) VALUES(?,?,?,?)', [$trip['id'],$uid,text($data, 'name'),text($data, 'description', 5000)]);
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                notify((int)$trip['owner_id'], 'Request baru untuk ' . $trip['name']);
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return [];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to accept or reject a trip request and publish approved stock. Changing its string must match every client caller.
        case 'review_request':
            // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
            requireRole('jastiper');
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid) {
                // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
                $id = integer($data, 'id');
                // SQL reads rows from requests. Changing columns, conditions or parameters changes which records the operation reads or writes.
                $request = one('SELECT * FROM requests WHERE id=?', [$id]);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if (!$request) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Request tidak ditemukan.', 404);
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Loads a trip scoped to its owner and can lock the row for a write. Changing the user ID or lock flag changes authorization or concurrency guarantees.
                $trip = ownTrip((int)$request['trip_id'], $uid, true);
                // Checks that the trip is available for the action. Relaxing status or date rules can accept sales or requests outside the trip window.
                activeTrip($trip);
                // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                $request = one('SELECT * FROM requests WHERE id=? FOR UPDATE', [$id]);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($request['status'] !== 'pending') {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Request sudah diproses.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Assigns approve from the expression shown. Edits change the value passed to later logic in this scope.
                $approve = !empty($data['approve']);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($approve) {
                    // Assigns photo from the expression shown. Edits change the value passed to later logic in this scope.
                    $photo = ownedImage(text($data, 'photo', 255), $uid);
                    // SQL adds rows to products. Changing columns, conditions or parameters changes which records the operation reads or writes.
                    query('INSERT INTO products(trip_id,source_request_id,name,description,price,stock,photo) VALUES(?,?,?,?,?,?,?)', [$trip['id'],$id,$request['name'],$request['description'],integer($data, 'price'),integer($data, 'stock', 1, 100000),$photo]);
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    productCategories((int)db()->lastInsertId(), $data['category_ids'] ?? []);
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // SQL writes columns in requests. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('UPDATE requests SET status=? WHERE id=?', [$approve ? 'approved' : 'rejected',$id]);
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                notify((int)$request['buyer_id'], 'Request ' . $request['name'] . ($approve ? ' disetujui. Barang tersedia di katalog.' : ' ditolak.'));
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return [];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to load the signed-in user’s basket. Changing its string must match every client caller.
        case 'cart':
            // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
            return query('SELECT c.quantity,p.*,t.name AS trip_name,t.owner_id,t.status AS trip_status,t.return_date FROM cart c JOIN products p ON p.id=c.product_id JOIN trips t ON t.id=p.trip_id WHERE c.user_id=? ORDER BY p.trip_id,p.id', [$uid])->fetchAll();
        // Routes this action to set a product’s quantity, with zero removing it. Changing its string must match every client caller.
        case 'cart_set':
            // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
            requireRole('penitip');
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid) {
                // Source comment. Editing it updates the explanation only.
                // The buyer row serializes cart writes, top-ups and checkout.
                // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                one('SELECT id FROM users WHERE id=? FOR UPDATE', [$uid]);
                // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
                $id = integer($data, 'product_id');
                // Assigns quantity from the expression shown. Edits change the value passed to later logic in this scope.
                $quantity = integer($data, 'quantity', 0, 100000);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($quantity === 0) {
                    // SQL removes rows from cart. Changing columns, conditions or parameters changes which records the operation reads or writes.
                    query('DELETE FROM cart WHERE user_id=? AND product_id=?', [$uid,$id]);
                    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                    return [];
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // SQL reads rows from products. Changing columns, conditions or parameters changes which records the operation reads or writes.
                $product = one('SELECT p.*,t.owner_id,t.status,t.return_date FROM products p JOIN trips t ON t.id=p.trip_id WHERE p.id=?', [$id]);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if (!$product) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Barang tidak ditemukan.', 404);
                // Checks that the trip is available for the action. Relaxing status or date rules can accept sales or requests outside the trip window.
                } activeTrip($product);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ((int)$product['owner_id'] === $uid) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Pilih barang milik jastiper lain.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($quantity > (int)$product['stock']) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Stok tidak cukup.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // SQL adds rows to cart, quantity. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('INSERT INTO cart(user_id,product_id,quantity) VALUES(?,?,?) ON DUPLICATE KEY UPDATE quantity=VALUES(quantity)', [$uid,$id,$quantity]);
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return [];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to reserve stock and create paid orders while debiting the buyer. Changing its string must match every client caller.
        case 'checkout':
            // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
            requireRole('penitip');
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid) {
                // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                $buyer = one('SELECT * FROM users WHERE id=? FOR UPDATE', [$uid]);
                // Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
                $key = text($data, 'operation_key', 80);
                // Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
                $existing = one('SELECT id FROM checkouts WHERE buyer_id=? AND operation_key=?', [$uid,$key]);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($existing) {
                    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                    return ['checkout_id' => (int)$existing['id']];
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
                $cart = query('SELECT * FROM cart WHERE user_id=? ORDER BY product_id', [$uid])->fetchAll();
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if (!$cart) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Keranjang masih kosong.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Assigns tripIds from the expression shown. Edits change the value passed to later logic in this scope.
                $tripIds = [];
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                foreach ($cart as $item) {
                    // SQL reads rows from products. Changing columns, conditions or parameters changes which records the operation reads or writes.
                    $product = one('SELECT trip_id FROM products WHERE id=?', [$item['product_id']]);
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    $tripIds[] = (int)$product['trip_id'];
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                sort($tripIds);
                // Assigns trips from the expression shown. Edits change the value passed to later logic in this scope.
                $trips = [];
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                foreach (array_unique($tripIds) as $id) {
                    // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                    $trip = one('SELECT * FROM trips WHERE id=? FOR UPDATE', [$id]);
                    // Checks that the trip is available for the action. Relaxing status or date rules can accept sales or requests outside the trip window.
                    activeTrip($trip);
                    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                    if ((int)$trip['owner_id'] === $uid) {
                        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                        fail('Tidak dapat membeli barang sendiri.');
                    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                    }
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    $trips[$id] = $trip;
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Assigns groups from the expression shown. Edits change the value passed to later logic in this scope.
                $groups = [];
                // Assigns total from the expression shown. Edits change the value passed to later logic in this scope.
                $total = 0;
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                foreach ($cart as $item) {
                    // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                    $product = one('SELECT * FROM products WHERE id=? FOR UPDATE', [$item['product_id']]);
                    // Assigns quantity from the expression shown. Edits change the value passed to later logic in this scope.
                    $quantity = (int)$item['quantity'];
                    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                    if ((int)$product['stock'] < $quantity) {
                        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                        fail('Stok ' . $product['name'] . ' tidak cukup. Perbarui keranjang.');
                    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                    }
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    $product['quantity'] = $quantity;
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    $groups[(int)$product['trip_id']][] = $product;
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    $total += (int)$product['price'] * $quantity;
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ((int)$buyer['balance'] < $total) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Saldo tidak cukup. Lakukan top-up terlebih dahulu.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
                query('INSERT INTO checkouts(buyer_id,operation_key) VALUES(?,?)', [$uid,$key]);
                // Assigns checkoutId from the expression shown. Edits change the value passed to later logic in this scope.
                $checkoutId = (int)db()->lastInsertId();
                // Assigns tripId from the expression shown. Edits change the value passed to later logic in this scope.
                foreach ($groups as $tripId => $items) {
                    // Assigns subtotal from the expression shown. Edits change the value passed to later logic in this scope.
                    $subtotal = array_sum(array_map(fn ($p) => (int)$p['price'] * $p['quantity'], $items));
                    // SQL adds rows to orders. Changing columns, conditions or parameters changes which records the operation reads or writes.
                    query('INSERT INTO orders(checkout_id,buyer_id,trip_id,total) VALUES(?,?,?,?)', [$checkoutId,$uid,$tripId,$subtotal]);
                    // Assigns orderId from the expression shown. Edits change the value passed to later logic in this scope.
                    $orderId = (int)db()->lastInsertId();
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    foreach ($items as $item) {
                        // SQL adds rows to order_items. Changing columns, conditions or parameters changes which records the operation reads or writes.
                        query('INSERT INTO order_items(order_id,product_id,name,price,quantity) VALUES(?,?,?,?,?)', [$orderId,$item['id'],$item['name'],$item['price'],$item['quantity']]);
                        // SQL writes columns in products. Changing columns, conditions or parameters changes which records the operation reads or writes.
                        query('UPDATE products SET stock=stock-? WHERE id=?', [$item['quantity'],$item['id']]);
                    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                    }
                    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                    notify((int)$trips[$tripId]['owner_id'], "Pesanan #$orderId telah dibayar.");
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // SQL writes columns in users. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('UPDATE users SET balance=balance-? WHERE id=?', [$total,$uid]);
                // Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
                query('INSERT INTO ledger(user_id,amount,description,operation_key) VALUES(?,?,?,?)', [$uid,-$total,'Pembayaran checkout #'.$checkoutId,'checkout:'.$checkoutId]);
                // SQL removes rows from cart. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('DELETE FROM cart WHERE user_id=?', [$uid]);
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                notify($uid, 'Checkout berhasil. Saldo ditahan hingga pesanan selesai.');
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return ['checkout_id' => $checkoutId];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to load wallet balance and ledger entries. Changing its string must match every client caller.
        case 'wallet':
            // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
            return ['balance' => $user['balance'],'ledger' => query('SELECT * FROM ledger WHERE user_id=? ORDER BY id DESC LIMIT 100', [$uid])->fetchAll()];
        // Routes this action to credit the demo wallet once per operation key. Changing its string must match every client caller.
        case 'topup':
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid) {
                // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                one('SELECT id FROM users WHERE id=? FOR UPDATE', [$uid]);
                // Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
                $key = 'topup:'.text($data, 'operation_key', 80);
                // Assigns amount from the expression shown. Edits change the value passed to later logic in this scope.
                $amount = integer($data, 'amount', 1000, 10000000);
                // Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
                $existing = one('SELECT amount FROM ledger WHERE user_id=? AND operation_key=?', [$uid,$key]);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($existing) {
                    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                    if ((int)$existing['amount'] !== $amount) {
                        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                        fail('Top-up ini sudah diproses dengan nominal lain. Periksa riwayat saldo.');
                    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                    }
                    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                    return [];
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // SQL writes columns in users. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('UPDATE users SET balance=balance+? WHERE id=?', [$amount,$uid]);
                // Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
                query('INSERT INTO ledger(user_id,amount,description,operation_key) VALUES(?,?,?,?)', [$uid,$amount,'Top-up saldo',$key]);
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return [];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to load buyer or seller orders and their line items. Changing its string must match every client caller.
        case 'orders':
            // Selects the buyer or seller mode for the request. Changing the header or role values must match the client and PHP role checks.
            $seller = ($_SERVER['HTTP_X_ROLE'] ?? '') === 'jastiper';
            // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
            $rows = query('SELECT o.*,t.name AS trip_name,t.owner_id,u.name AS buyer_name,s.name AS seller_name,r.rating,r.comment FROM orders o JOIN trips t ON t.id=o.trip_id JOIN users u ON u.id=o.buyer_id JOIN users s ON s.id=t.owner_id LEFT JOIN reviews r ON r.order_id=o.id WHERE '.($seller ? 't.owner_id=?' : 'o.buyer_id=?').' ORDER BY o.id DESC', [$uid])->fetchAll();
            // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
            foreach ($rows as &$row) {
                // SQL reads rows from order_items. Changing columns, conditions or parameters changes which records the operation reads or writes.
                $row['items'] = query('SELECT * FROM order_items WHERE order_id=?', [$row['id']])->fetchAll();
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            }
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return $rows;
        // Routes this action to advance an order and release held payment when accepted. Changing its string must match every client caller.
        case 'order_status':
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid) {
                // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
                $id = integer($data, 'id');
                // SQL reads rows from orders. Changing columns, conditions or parameters changes which records the operation reads or writes.
                $order = one('SELECT o.*,t.owner_id FROM orders o JOIN trips t ON t.id=o.trip_id WHERE o.id=?', [$id]);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if (!$order) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Pesanan tidak ditemukan.', 404);
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Assigns next from the expression shown. Edits change the value passed to later logic in this scope.
                $next = text($data, 'status', 20);
                // Assigns buyer from the expression shown. Edits change the value passed to later logic in this scope.
                $buyer = (int)$order['buyer_id'];
                // Assigns seller from the expression shown. Edits change the value passed to later logic in this scope.
                $seller = (int)$order['owner_id'];
                // Source comment. Editing it updates the explanation only.
                // Use ascending user locks for settlement to avoid buyer/seller lock inversion.
                // Assigns lockIds from the expression shown. Edits change the value passed to later logic in this scope.
                $lockIds = [$buyer,$seller];
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                sort($lockIds);
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                foreach (array_unique($lockIds) as $lockId) {
                    // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                    one('SELECT id FROM users WHERE id=? FOR UPDATE', [$lockId]);
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                $order = one('SELECT * FROM orders WHERE id=? FOR UPDATE', [$id]);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($next === 'completed') {
                    // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
                    requireRole('penitip');
                    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                    if ($buyer !== $uid) {
                        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                        fail('Pesanan tidak dapat diakses.', 403);
                    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                    }
                // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
                } else {
                    // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
                    requireRole('jastiper');
                    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                    if ($seller !== $uid) {
                        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                        fail('Pesanan tidak dapat diakses.', 403);
                    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                    }
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($order['status'] === $next) {
                    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                    return [];
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Assigns allowed from the expression shown. Edits change the value passed to later logic in this scope.
                $allowed = ['paid' => 'purchased','purchased' => 'delivered','delivered' => 'completed'];
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if (($allowed[$order['status']] ?? '') !== $next) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Urutan status pesanan tidak valid.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // SQL writes columns in orders. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('UPDATE orders SET status=? WHERE id=?', [$next,$id]);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($next === 'completed') {
                    // SQL writes columns in users. Changing columns, conditions or parameters changes which records the operation reads or writes.
                    query('UPDATE users SET balance=balance+? WHERE id=?', [$order['total'],$seller]);
                    // Passes or stores an operation key used to recognize a retry. Changing its scope or uniqueness affects whether repeated checkout or top-up requests are safe.
                    query('INSERT INTO ledger(user_id,amount,description,operation_key) VALUES(?,?,?,?)', [$seller,$order['total'],"Pesanan #$id selesai",'settle:'.$id]);
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                notify($buyer, "Pesanan #$id berstatus $next.");
                // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
                notify($seller, "Pesanan #$id berstatus $next.");
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return [];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to save feedback for a completed order. Changing its string must match every client caller.
        case 'review':
            // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
            requireRole('penitip');
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid) {
                // Assigns id from the expression shown. Edits change the value passed to later logic in this scope.
                $id = integer($data, 'order_id');
                // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
                $order = one('SELECT * FROM orders WHERE id=? FOR UPDATE', [$id]);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if (!$order || (int)$order['buyer_id'] !== $uid || $order['status'] !== 'completed') {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Ulasan tersedia setelah pesanan selesai.', 403);
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // SQL reads rows from reviews. Changing columns, conditions or parameters changes which records the operation reads or writes.
                if (one('SELECT order_id FROM reviews WHERE order_id=?', [$id])) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Pesanan sudah diulas.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // SQL adds rows to reviews. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('INSERT INTO reviews(order_id,rating,comment) VALUES(?,?,?)', [$id,integer($data, 'rating', 1, 5),text($data, 'comment', 1000)]);
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return [];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to save a verified seller trip’s GPS point and selfie reference. Changing its string must match every client caller.
        case 'checkin':
            // Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
            requireRole('jastiper');
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return transaction(function () use ($data, $uid) {
                // Loads a trip scoped to its owner and can lock the row for a write. Changing the user ID or lock flag changes authorization or concurrency guarantees.
                $trip = ownTrip(integer($data, 'trip_id'), $uid, true);
                // Uses the current calendar date or sets its timezone. Changing the timezone shifts trip availability and check-in cutoffs around midnight.
                if ($trip['status'] !== 'live' || date('Y-m-d') < $trip['departure'] || date('Y-m-d') > $trip['return_date']) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Check-in hanya tersedia saat live trip pada tanggalnya.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Assigns latitude from the expression shown. Edits change the value passed to later logic in this scope.
                $latitude = filter_var($data['latitude'] ?? null, FILTER_VALIDATE_FLOAT);
                // Assigns longitude from the expression shown. Edits change the value passed to later logic in this scope.
                $longitude = filter_var($data['longitude'] ?? null, FILTER_VALIDATE_FLOAT);
                // Assigns accuracy from the expression shown. Edits change the value passed to later logic in this scope.
                $accuracy = filter_var($data['accuracy'] ?? null, FILTER_VALIDATE_FLOAT);
                // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
                if ($latitude === false || $longitude === false || $accuracy === false || !is_finite($latitude) || !is_finite($longitude) || !is_finite($accuracy) || abs($latitude) > 90 || abs($longitude) > 180 || $accuracy < 0) {
                    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
                    fail('Koordinat GPS tidak valid.');
                // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
                }
                // Assigns photo from the expression shown. Edits change the value passed to later logic in this scope.
                $photo = ownedImage(text($data,'photo',255),$uid);
                // SQL adds rows to checkins. Changing columns, conditions or parameters changes which records the operation reads or writes.
                query('INSERT INTO checkins(trip_id,latitude,longitude,accuracy,note,photo) VALUES(?,?,?,?,?,?)',[$trip['id'],$latitude,$longitude,$accuracy,text($data,'note',200),$photo]);
                // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
                return [];
            // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
            });
        // Routes this action to save validated image bytes as a PNG. Changing its string must match every client caller.
        case 'upload': return ['path' => saveImage(text($data,'image',8000000),$uid)];
        // Sorts returned rows by the specified columns and direction. Changing this changes list order and which rows appear first if a limit applies.
        case 'inbox': return query('SELECT * FROM notifications WHERE user_id=? ORDER BY id DESC LIMIT 100',[$uid])->fetchAll();
        // Routes this action to mark the user’s notifications read. Changing its string must match every client caller.
        case 'read_inbox': query('UPDATE notifications SET is_read=1 WHERE user_id=?',[$uid]);
            // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
            return [];
        // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
        default: fail('Endpoint tidak ditemukan.',404);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
