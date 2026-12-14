@extends('shop.layout')
@section('title', 'Bản tin')
@section('content')
@include('shop.newsletter-form', ['standalone' => true])
@endsection
