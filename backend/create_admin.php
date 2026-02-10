<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Models\User;
use Illuminate\Support\Facades\Hash;

// Create admin user
$admin = User::create([
    'name' => 'Admin',
    'email' => 'admin@szabadsagmozi.hu',
    'password' => Hash::make('admin123'),
    'is_admin' => true,
]);

echo "Admin user created successfully!\n";
echo "Email: admin@szabadsagmozi.hu\n";
echo "Password: admin123\n";
echo "\nPlease change this password after first login!\n";
