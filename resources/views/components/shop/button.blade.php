@props(['href' => null, 'variant' => 'primary', 'type' => 'button'])
@if ($href)
    <a href="{{ $href }}" {{ $attributes->class(['shop-button', 'shop-button--'.$variant]) }}>{{ $slot }} <span aria-hidden="true">↗</span></a>
@else
    <button type="{{ $type }}" {{ $attributes->class(['shop-button', 'shop-button--'.$variant]) }}>{{ $slot }}</button>
@endif
