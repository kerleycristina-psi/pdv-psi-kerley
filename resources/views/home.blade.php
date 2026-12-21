@extends('layouts.app')

@section('content')
  @foreach (config('site.telas') as $tela)
    @include('telas.' . $tela)

  @endforeach
@endsection
