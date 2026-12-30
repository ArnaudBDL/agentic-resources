<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title ?? '<nom-application>' }}</title>
    {{-- Feuille compilée depuis resources/scss/app.scss --}}
</head>
<body>
    @include('partials.header')
    <main>@yield('content')</main>
    @include('partials.footer')
    <x-toast />
</body>
</html>
