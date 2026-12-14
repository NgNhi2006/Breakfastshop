<div class="flex items-start max-md:flex-col">
    <div class="me-10 w-full pb-4 md:w-[220px]">
        <flux:navlist aria-label="{{ __('Settings') }}">
            <flux:navlist.item :href="route('account')">Tổng quan</flux:navlist.item>
            <flux:navlist.item :href="route('profile.edit')">Thông tin cá nhân</flux:navlist.item>
            <flux:navlist.item :href="route('security.edit')">Bảo mật</flux:navlist.item>
            <form method="POST" action="{{ route('logout') }}">@csrf<button type="submit" class="account-logout">Đăng xuất</button></form>
        </flux:navlist>
    </div>

    <flux:separator class="md:hidden" />

    <div class="flex-1 self-stretch max-md:pt-6">
        <flux:heading>{{ $heading ?? '' }}</flux:heading>
        <flux:subheading>{{ $subheading ?? '' }}</flux:subheading>

        <div class="mt-5 w-full max-w-lg">
            {{ $slot }}
        </div>
    </div>
</div>
