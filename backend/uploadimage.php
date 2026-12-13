<?php

// Expose the upload endpoint through the main JSON API. Reusing dispatch keeps upload authentication and error handling consistent.

// The assignment's named image endpoint uses the same authenticated API contract.
require __DIR__ . '/api.php';
