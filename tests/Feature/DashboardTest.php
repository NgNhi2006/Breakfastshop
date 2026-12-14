<?php

use App\Models\User;

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('login'));
});

test('authenticated users can visit the dashboard', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('account'));
});

test('account page requires login and shows customer shortcuts', function () {
    $this->get(route('account'))->assertRedirect(route('login'));

    $user = User::factory()->create(['name' => 'Lan']);

    $this->actingAs($user)->get(route('account'))
        ->assertOk()
        ->assertSeeText('Chào Lan')
        ->assertSeeText('Giỏ hàng')
        ->assertDontSeeText('Lịch sử đơn hàng');
});
