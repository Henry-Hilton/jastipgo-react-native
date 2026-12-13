<?php
// Starts PHP mode.

// Source comment. Editing it updates the explanation only.
// Route requests for the local PHP server. Path checks keep config, SQL and internal PHP files out of direct browser access.

// Source comment. Editing it updates the explanation only.
// Local PHP development server only. Apache uses the supplied .htaccess files.
// Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
if (PHP_SAPI !== 'cli-server') {
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    http_response_code(404);
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    exit;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
// Assigns path from the expression shown. Edits change the value passed to later logic in this scope.
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
// Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
if (in_array($path, ['/api.php','/uploadimage.php','/image.php'], true)) {
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return false;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
// Checks the requested file or path. Relaxing the checks can make internal files or invalid uploads reachable.
if (preg_match('#^/images/[0-9]+/[a-zA-Z0-9_]+\.png$#', $path) && is_file(__DIR__ . $path)) {
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    header('Content-Type: image/png');
    // Controls cross-origin browser requests. Removing the required origin, method or headers can break the Expo web app while native requests still work.
    header('Access-Control-Allow-Origin: *');
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    header('X-Content-Type-Options: nosniff');
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    readfile(__DIR__ . $path);
    // Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
    return true;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
// Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
http_response_code(404);
// Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
return true;
