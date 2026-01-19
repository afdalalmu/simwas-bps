@extends('layouts.app')

@section('title', 'Kelola Arsip')

@section('main')
    @include('components.arsiparis-header')
    @include('components.arsiparis-sidebar')

    <div class="main-content">
        <section class="section">
            <div class="section-header">
                <h1>Kelola Arsip</h1>
            </div>

            <div class="section-body">

                {{-- Tabs --}}
                <ul class="nav nav-pills nav-justified mb-3" role="tablist">
                    <li class="nav-item">
                        <a class="nav-link {{ ($activeTab ?? 'tambah') === 'tambah' || ($activeTab ?? '') === 'edit' ? 'active' : '' }}"
                            data-toggle="tab" href="#tab-tambah">
                            <i class="fas fa-plus-circle mr-1"></i>
                            {{ isset($editArsip) ? 'Lengkapi Arsip' : 'Tambah Arsip Baru' }}
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link {{ ($activeTab ?? '') === 'daftar' ? 'active' : '' }}" data-toggle="tab"
                            href="#tab-daftar">
                            <i class="fas fa-list mr-1"></i> Lihat Daftar Arsip
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" data-toggle="tab" href="#tab-jra">
                            <i class="far fa-clock mr-1"></i> Cek JRA
                        </a>
                    </li>
                </ul>

                <div class="tab-content">
                    <div class="tab-pane fade {{ !isset($activeTab) || $activeTab === 'tambah' || $activeTab === 'edit' ? 'show active' : '' }}"
                        id="tab-tambah" role="tabpanel">
                        @include('arsiparis.kelola-arsip.tambah')
                    </div>

                    <div class="tab-pane fade {{ isset($activeTab) && $activeTab === 'daftar' ? 'show active' : '' }}"
                        id="tab-daftar" role="tabpanel">
                        @include('arsiparis.kelola-arsip.daftar')
                    </div>

                    <div class="tab-pane fade {{ isset($activeTab) && $activeTab === 'jra' ? 'show active' : '' }}"
                        id="tab-jra" role="tabpanel">
                        @include('arsiparis.kelola-arsip.jra')
                    </div>
                </div>

            </div>
        </section>
    </div>
@endsection

@if (session('success'))
    <script>
        [
            'kode_klasifikasi',
            'judul_berkas',
            'uraian',
            'skkaa',
            'unit_cipta',
            'masa_retensi'
        ].forEach(k => localStorage.removeItem(k));
    </script>
@endif

@push('scripts')
    <script src="{{ asset('js/page/arsiparis/kelola-arsip.js') }}"></script>
@endpush
