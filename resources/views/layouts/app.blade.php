<!doctype html>
<html lang="pt-BR">
  <head>
    <script>document.documentElement.classList.add("js");</script>
    @include('partials.head')
    <link rel="stylesheet" href="{{ asset('css/site.css') }}?v={{ filemtime(public_path('css/site.css')) }}" />
  </head>
  <body>
    @include('partials.header')

    <main>
      @yield('content')
    </main>

    @include('partials.footer')
    @include('partials.tabs')

    <div id="toast" role="status" aria-live="polite"></div>

    <script>window.SITE = @json(['whatsapp' => config('site.whatsapp')]);</script>
    <script src="{{ asset('js/site.js') }}?v={{ filemtime(public_path('js/site.js')) }}"></script>
    <script src="{{ asset('js/extras.js') }}?v={{ filemtime(public_path('js/extras.js')) }}"></script>
  </body>
</html>
