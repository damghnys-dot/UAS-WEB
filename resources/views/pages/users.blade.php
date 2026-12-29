@extends('layouts.app')
@section('title', 'Pengguna')

@section('content')
    <div class="page-head">
        <h1>Pengguna</h1>
        <button class="btn btn-primary" type="button" id="create" data-role="admin">Tambah pengguna</button>
    </div>
    <form class="filters" id="filters" role="search" data-role="admin">
        <div class="field grow">
            <label for="search">Cari</label>
            <input id="search" name="search" type="search" maxlength="100" placeholder="Nama, NIM, atau email">
        </div>
        <fieldset class="chips">
            <legend class="sr-only">Peran</legend>
            <div>
                <label class="chip"><input type="radio" name="role" value="" checked><span>Semua</span></label>
                @foreach (\App\Enums\UserRole::cases() as $role)
                    <label class="chip"><input type="radio" name="role" value="{{ $role->value }}"><span>{{ $role->label() }}</span></label>
                @endforeach
            </div>
        </fieldset>
    </form>
    <div id="list" class="panel"></div>
@endsection

@section('script')
    <script type="module" src="{{ asset('js/pages/users.js') }}"></script>
@endsection
