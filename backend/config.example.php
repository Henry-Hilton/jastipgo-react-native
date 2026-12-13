<?php
// Starts PHP mode.

// Source comment. Editing it updates the explanation only.
// Template for a private config.php on the server. The DSN picks the database, and the username and password must match its grants.

// Source comment. Editing it updates the explanation only.
// Copy to config.php on the server. Never put actual credentials in source control.
// Passes the indicated value back to the caller or supplies JSX to render. Changing the value changes what the consumer receives.
return [
    // Assigns host from the expression shown. Edits change the value passed to later logic in this scope.
    'dsn' => 'mysql:host=localhost;dbname=react_160423172;charset=utf8mb4',
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    'user' => 'react_160423172',
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    'password' => 'REPLACE_WITH_SERVER_PASSWORD',
    // Part of the surrounding declaration or statement. Changing its literal or identifier must match the corresponding caller, schema or component definition.
    'timezone' => 'Asia/Jakarta',
// Closes or separates part of the surrounding expression, block or data structure. Moving it changes grouping or causes a syntax error.
];
