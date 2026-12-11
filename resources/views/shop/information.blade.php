@extends('shop.layout')
@section('title', $page['title'])
@section('content')
<section class="shop-container info-page editorial-page"><p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> / {{ $page['title'] }}</p><h1>{{ $page['title'] }}</h1><p class="info-lead">{{ $page['lead'] }}</p>@foreach($page['sections'] as $section)<section class="editorial-section"><h2>{{ $section['title'] }}</h2><p>{{ $section['body'] }}</p></section>@endforeach<div class="hero-actions"><x-shop.button :href="route('contact')">Liên hệ</x-shop.button><a class="text-link" href="{{ route('menu') }}">Xem thực đơn ↗</a></div></section>
@endsection
