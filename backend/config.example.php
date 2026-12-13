<?php

// Template for a private config.php on the server. The DSN picks the database, and the username and password must match its grants.

// Copy to config.php on the server. Never put actual credentials in source control.
return [
    'dsn' => 'mysql:host=localhost;dbname=react_160423172;charset=utf8mb4',
    'user' => 'react_160423172',
    'password' => 'REPLACE_WITH_SERVER_PASSWORD',
    'timezone' => 'Asia/Jakarta',
];
