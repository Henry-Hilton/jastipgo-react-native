<?php
// Starts PHP mode.

// Source comment. Editing it updates the explanation only.
// Centralize database access, authorization, validation and image storage. Edits here affect every PHP action that calls these helpers.

// Disables PHP scalar coercion in typed calls where strict types apply. Removing it allows some strings and numbers to be coerced.
declare(strict_types=1);

// Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
final class ApiError extends RuntimeException
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Assigns status from the expression shown. Edits change the value passed to later logic in this scope.
    public function __construct(string $message, public int $status = 422)
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    {
        // Declares this field or option in its containing object or type. Changing its value or shape affects its consumers.
        parent::__construct($message);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines fail. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function fail(string $message, int $status = 422): never
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
    throw new ApiError($message, $status);
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines db. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function db(): PDO
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    static $connection;
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if ($connection instanceof PDO) {
        // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
        return $connection;
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Assigns path from the expression shown. Edits change the value passed to later logic in this scope.
    $path = __DIR__ . '/config.php';
    // Checks the requested file or path. Relaxing the checks can make internal files or invalid uploads reachable.
    $config = is_file($path) ? require $path : [];
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    date_default_timezone_set($config['timezone'] ?? 'Asia/Jakarta');
    // Assigns dsn from the expression shown. Edits change the value passed to later logic in this scope.
    $dsn = getenv('JASTIPGO_DSN') ?: ($config['dsn'] ?? '');
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if ($dsn === '') {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Backend database belum dikonfigurasi.', 503);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Assigns connection from the expression shown. Edits change the value passed to later logic in this scope.
    $connection = new PDO(
        // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
        $dsn,
        // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
        getenv('JASTIPGO_DB_USER') ?: ($config['user'] ?? ''),
        // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
        getenv('JASTIPGO_DB_PASSWORD') ?: ($config['password'] ?? ''),
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        [
            // Assigns ATTR_ERRMODE from the expression shown. Edits change the value passed to later logic in this scope.
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            // Assigns ATTR_DEFAULT_FETCH_MODE from the expression shown. Edits change the value passed to later logic in this scope.
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            // Assigns ATTR_EMULATE_PREPARES from the expression shown. Edits change the value passed to later logic in this scope.
            PDO::ATTR_EMULATE_PREPARES => false,
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        ]
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    );
    // Uses the current calendar date or sets its timezone. Changing the timezone shifts trip availability and check-in cutoffs around midnight.
    $connection->exec('SET time_zone = ' . $connection->quote(date('P')));
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return $connection;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines query. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function query(string $sql, array $params = []): PDOStatement
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Prepares or executes a parameterized SQL statement. Keep placeholder count, order and values aligned and avoid interpolating untrusted input.
    $statement = db()->prepare($sql);
    // Prepares or executes a parameterized SQL statement. Keep placeholder count, order and values aligned and avoid interpolating untrusted input.
    $statement->execute($params);
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return $statement;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines one. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function one(string $sql, array $params = []): array
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return query($sql, $params)->fetch() ?: [];
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines transaction. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function transaction(callable $work): mixed
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Controls the transaction boundary. Moving the commit or rollback can leave some order, stock or balance writes applied without the others.
    db()->beginTransaction();
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    try {
        // Assigns result from the expression shown. Edits change the value passed to later logic in this scope.
        $result = $work();
        // Controls the transaction boundary. Moving the commit or rollback can leave some order, stock or balance writes applied without the others.
        db()->commit();
        // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
        return $result;
    // Handles an exception or performs cleanup after this operation. Moving this block can change which failures are surfaced or which resources get released.
    } catch (Throwable $error) {
        // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
        if (db()->inTransaction()) {
            // Controls the transaction boundary. Moving the commit or rollback can leave some order, stock or balance writes applied without the others.
            db()->rollBack();
        // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
        }
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        throw $error;
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines text. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function text(array $data, string $key, int $max = 150, bool $required = true): string
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Assigns value from the expression shown. Edits change the value passed to later logic in this scope.
    $value = $data[$key] ?? '';
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!is_string($value)) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail("Isian $key tidak valid.");
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // trim removes leading and trailing whitespace before using the value. Changing its input, options or callback changes the corresponding result.
    $value = trim($value);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (($required && $value === '') || strlen($value) > $max) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail("Periksa isian $key.");
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return $value;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines integer. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function integer(array $data, string $key, int $min = 1, int $max = 1000000000): int
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Assigns value from the expression shown. Edits change the value passed to later logic in this scope.
    $value = filter_var($data[$key] ?? null, FILTER_VALIDATE_INT);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if ($value === false || $value < $min || $value > $max) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail("Periksa angka $key.");
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return $value;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines dateValue. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function dateValue(array $data, string $key): string
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Assigns value from the expression shown. Edits change the value passed to later logic in this scope.
    $value = text($data, $key, 10);
    // Assigns parsed from the expression shown. Edits change the value passed to later logic in this scope.
    $parsed = DateTimeImmutable::createFromFormat('!Y-m-d', $value);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!$parsed || $parsed->format('Y-m-d') !== $value) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Tanggal tidak valid.');
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return $value;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines currentUser. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function currentUser(): array
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Passes or reads the bearer token used to identify the caller. Changing the header or token format must be coordinated across the client, web server and PHP.
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    // Passes or reads the bearer token used to identify the caller. Changing the header or token format must be coordinated across the client, web server and PHP.
    if (!preg_match('/^Bearer ([a-f0-9]{64})$/', $header, $match)) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Silakan masuk kembali.', 401);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // SQL reads rows from sessions. Changing columns, conditions or parameters changes which records the operation reads or writes.
    $user = one('SELECT u.id,u.name,u.email,u.balance FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>NOW()', [hash('sha256', $match[1])]);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!$user) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Sesi berakhir. Silakan masuk kembali.', 401);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return $user;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Enforces the requested role in PHP. Changing the accepted role changes which mode can use this action. Keep ownership checks separate.
function requireRole(string $role): void
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Selects the buyer or seller mode for the request. Changing the header or role values must match the client and PHP role checks.
    if (($_SERVER['HTTP_X_ROLE'] ?? '') !== $role) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail("Beralih ke peran $role untuk tindakan ini.", 403);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Loads a trip scoped to its owner and can lock the row for a write. Changing the user ID or lock flag changes authorization or concurrency guarantees.
function ownTrip(int $id, int $userId, bool $lock = false): array
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Locks matching database rows until the transaction ends. Removing or reordering locks may allow concurrent orders or wallet writes to produce inconsistent results.
    $trip = one('SELECT * FROM trips WHERE id=?' . ($lock ? ' FOR UPDATE' : ''), [$id]);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!$trip || (int)$trip['owner_id'] !== $userId) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Trip tidak dapat diakses.', 403);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return $trip;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Checks that the trip is available for the action. Relaxing status or date rules can accept sales or requests outside the trip window.
function activeTrip(array $trip): void
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Uses the current calendar date or sets its timezone. Changing the timezone shifts trip availability and check-in cutoffs around midnight.
    if (!in_array($trip['status'], ['open', 'live'], true) || $trip['return_date'] < date('Y-m-d')) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Trip sudah tidak menerima pesanan.');
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines notify. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function notify(int $userId, string $message): void
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // SQL adds rows to notifications. Changing columns, conditions or parameters changes which records the operation reads or writes.
    query('INSERT INTO notifications(user_id,message) VALUES(?,?)', [$userId, $message]);
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines productCategories. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function productCategories(int $productId, mixed $ids): void
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!is_array($ids) || !$ids || count($ids) > 6) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Pilih minimal satu kategori.');
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Assigns categories from the expression shown. Edits change the value passed to later logic in this scope.
    $categories = [];
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    foreach ($ids as $id) {
        // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
        $categories[] = integer(['id' => $id], 'id', 1, 6);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // SQL removes rows from product_categories. Changing columns, conditions or parameters changes which records the operation reads or writes.
    query('DELETE FROM product_categories WHERE product_id=?', [$productId]);
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    foreach (array_unique($categories) as $id) {
        // SQL adds rows to product_categories. Changing columns, conditions or parameters changes which records the operation reads or writes.
        query('INSERT INTO product_categories(product_id,category_id) VALUES(?,?)', [$productId, $id]);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines productRows. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function productRows(string $where, array $params, int $userId): array
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Inside the SQL below, Joins each product to its trip and seller, then applies the caller’s filter and orders newer products first. Keep the filter placeholders aligned after the user ID.
    // Inside the SQL below, Adds the signed-in user’s favorite flag using the first bound parameter. Removing it breaks favorite state in product cards.
    // SQL reads rows from the indicated tables. Changing columns, conditions or parameters changes which records the operation reads or writes.
    $rows = query('SELECT p.*,t.name AS trip_name,t.destination,t.departure,t.return_date,t.status AS trip_status,t.owner_id,u.name AS owner_name,
        EXISTS(SELECT 1 FROM favorites f WHERE f.product_id=p.id AND f.user_id=?) AS favorite
        FROM products p JOIN trips t ON t.id=p.trip_id JOIN users u ON u.id=t.owner_id WHERE ' . $where . ' ORDER BY p.id DESC', [$userId, ...$params])->fetchAll();
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    foreach ($rows as &$row) {
        // SQL reads rows from categories. Changing columns, conditions or parameters changes which records the operation reads or writes.
        $row['categories'] = query('SELECT c.* FROM categories c JOIN product_categories pc ON pc.category_id=c.id WHERE pc.product_id=?', [$row['id']])->fetchAll();
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return $rows;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines saveImage. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function saveImage(string $encoded, int $userId): string
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (strlen($encoded) > 8000000) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Foto maksimal 6 MB.');
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Decodes or normalizes uploaded image bytes. Altering the encoding or validation changes what PHP can save and what the client can display.
    $bytes = base64_decode($encoded, true);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if ($bytes === false || strlen($bytes) > 6000000) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Foto tidak valid.');
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Assigns image from the expression shown. Edits change the value passed to later logic in this scope.
    $image = @getimagesizefromstring($bytes);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!$image || !in_array($image['mime'], ['image/jpeg','image/png'], true)
        // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
        || $image[0] > 4096 || $image[1] > 4096 || $image[0] * $image[1] > 16000000) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Gunakan foto JPG/PNG maksimal 4096 piksel dan 16 megapiksel.');
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Decodes or normalizes uploaded image bytes. Altering the encoding or validation changes what PHP can save and what the client can display.
    if (!function_exists('imagecreatefromstring')) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Server memerlukan ekstensi GD untuk menyimpan PNG.', 503);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Decodes or normalizes uploaded image bytes. Altering the encoding or validation changes what PHP can save and what the client can display.
    $decoded = @imagecreatefromstring($bytes);
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!$decoded) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Foto tidak dapat dibaca.');
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Assigns folder from the expression shown. Edits change the value passed to later logic in this scope.
    $folder = __DIR__ . '/images/' . $userId;
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if (!is_dir($folder) && !mkdir($folder, 0775, true) && !is_dir($folder)) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Folder foto tidak dapat dibuat.', 500);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Assigns path from the expression shown. Edits change the value passed to later logic in this scope.
    $path = 'images/' . $userId . '/' . date('YmdHis') . '_' . bin2hex(random_bytes(8)) . '.png';
    // Decodes or normalizes uploaded image bytes. Altering the encoding or validation changes what PHP can save and what the client can display.
    if (!imagepng($decoded, __DIR__ . '/' . $path)) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Foto gagal disimpan.', 500);
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return $path;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}

// Defines ownedImage. Renaming inputs changes the values consumed inside, and changing the parameter list may require adapting callers.
function ownedImage(string $path, int $userId): string
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
{
    // Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
    if ($path === '') {
        // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
        return '';
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Checks the requested file or path. Relaxing the checks can make internal files or invalid uploads reachable.
    if (!preg_match('#^images/' . $userId . '/[a-zA-Z0-9_]+\.png$#', $path) || !is_file(__DIR__ . '/' . $path)) {
        // Stops this path with the specified error. Changing the text changes feedback, while changing the HTTP status can alter client handling.
        fail('Unggah foto terlebih dahulu.');
    // Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
    }
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return $path;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
