<?php
// Starts PHP mode.

// Source comment. Editing it updates the explanation only.
// Serve validated relative PNG paths. Keep the path pattern strict to prevent reads outside the upload layout.

// Disables PHP scalar coercion in typed calls where strict types apply. Removing it allows some strings and numbers to be coerced.
declare(strict_types=1);

// Source comment. Editing it updates the explanation only.
// Serve normalized uploads with CORS on both nginx and Apache hosting.
// Assigns path from the expression shown. Edits change the value passed to later logic in this scope.
$path = $_GET['path'] ?? '';
// Runs or renders this branch only when its condition passes. Changing the comparison or guard changes which users, records or UI states take this branch.
if (!is_string($path)
    // Checks the requested file or path. Relaxing the checks can make internal files or invalid uploads reachable.
    || !preg_match('#^images/[0-9]+/[a-zA-Z0-9_]+\.png$#', $path)
    // Checks the requested file or path. Relaxing the checks can make internal files or invalid uploads reachable.
    || !is_file(__DIR__ . '/' . $path)) {
    // Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
    http_response_code(404);
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    exit;
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
}
// Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
header('Content-Type: image/png');
// Controls cross-origin browser requests. Removing the required origin, method or headers can break the Expo web app while native requests still work.
header('Access-Control-Allow-Origin: *');
// Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
header('X-Content-Type-Options: nosniff');
// Sets caching behavior. Changing lifetime or cacheability affects how soon clients see updates and whether intermediaries cache the response.
header('Cache-Control: public, max-age=86400, immutable');
// Continues the surrounding expression or call with the arguments shown. Changing them affects that operation’s output or branch selection.
readfile(__DIR__ . '/' . $path);
