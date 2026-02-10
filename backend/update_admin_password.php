<?php
require __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';
$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$user = \App\Models\User::where('email', 'admin@szabadsagmozi.hu')->first();

if ($user) {
    $user->password = bcrypt('admin123');
    $user->save();
    echo "Admin password updated successfully!\n";
    echo "Email: admin@szabadsagmozi.hu\n";
    echo "Password: admin123\n";
} else {
    echo "Admin user not found!\n";
}
