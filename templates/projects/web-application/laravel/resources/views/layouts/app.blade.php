<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title ?? '<nom-application>' }}</title>
    {{-- Assets compilés par Vite ou Webpack (choix à
         l'initialisation) ; adapter les entrées au bundler retenu. --}}
    @vite(['resources/scss/app.scss', 'resources/js/mobile-nav.js'])
</head>
{{-- has-bottom-nav réserve la place de la barre basse mobile ;
     retirer la classe si le choix est offcanvas seul. --}}
<body class="has-bottom-nav">
    {{-- Habillage du site : header/footer appartiennent au layout.
         Navigation mobile : offcanvas par défaut, barre basse
         selon l'application (choix à l'initialisation). --}}
    @include('layout.site.header')
    @include('layout.site.offcanvas-menu')
    <main>@yield('content')</main>
    @include('layout.site.footer')
    @include('layout.site.bottom-nav')
    <x-toast />
</body>
</html>
