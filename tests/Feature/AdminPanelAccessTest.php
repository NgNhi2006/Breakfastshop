<?php

use App\Models\User;

test('regular customers cannot access the admin panel', function () {
    $customer = User::factory()->create();

    $this->actingAs($customer)->get('/admin')->assertForbidden();
});

test('administrators can access the admin panel', function () {
    $administrator = User::factory()->create(['is_admin' => true]);

    $this->actingAs($administrator)->get('/admin')->assertOk();
});
