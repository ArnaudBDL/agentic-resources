@if (session('flash'))
    <div class="toast toast--{{ session('flash.type', 'info') }}" role="status">
        {{ session('flash.message') }}
    </div>
@endif
