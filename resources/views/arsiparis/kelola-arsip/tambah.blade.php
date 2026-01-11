<form action="#" method="POST" enctype="multipart/form-data">
    @csrf
    <div class="row">
        {{-- KIRI --}}
        <div class="card-body">

            {{-- BARIS 1: KODE KLASIFIKASI & SKKAA --}}
            <div class="form-row">
                <div class="form-group col-md-6">
                    <label>Kode Klasifikasi <span class="text-danger">*</span></label>
                    <input type="text" id="kode_klasifikasi" name="kode_klasifikasi" class="form-control"
                        placeholder="Contoh: KP.01.01">
                </div>

                <div class="form-group col-md-6">
                    <label>SKKAA (Sifat Keamanan) <span class="text-danger">*</span></label>
                    <select id="skkaa" name="skkaa" class="form-control">
                        <option value="">-- Pilih --</option>
                        <option value="BIASA">Biasa</option>
                        <option value="TERBATAS">Terbatas</option>
                        <option value="RAHASIA">Rahasia</option>
                    </select>
                </div>
            </div>

            {{-- BARIS 2: JUDUL BERKAS --}}
            <div class="form-group">
                <label>Judul Berkas <span class="text-danger">*</span></label>
                <input type="text" id="judul_berkas" name="judul_berkas" class="form-control"
                    placeholder="Contoh: Laporan Pengawasan Triwulan I">
            </div>

            {{-- BARIS 3: URAIAN --}}
            <div class="form-group">
                <label>Uraian</label>
                <textarea id="uraian" name="uraian" class="form-control" rows="8" placeholder="Deskripsi singkat isi arsip"></textarea>
            </div>

            {{-- BARIS 4: UNIT CIPTA --}}
            <div class="form-group">
                <label>Unit Cipta <span class="text-danger">*</span></label>
                <select id="unit_cipta" name="unit_cipta" class="form-control">
                    <option value="">-- Pilih Unit Cipta --</option>
                    <option value="Inspektorat Utama">Inspektorat Utama</option>
                    <option value="Bagian Umum Inspektorat Utama">Bagian Umum Inspektorat Utama</option>
                    <option value="Inspektorat Wilayah I">Inspektorat Wilayah I</option>
                    <option value="Inspektorat Wilayah II">Inspektorat Wilayah II</option>
                    <option value="Inspektorat Wilayah III">Inspektorat Wilayah III</option>
                </select>
            </div>

            {{-- BARIS 5: MASA RETENSI --}}
            <div class="form-group">
                <label>Masa Retensi (Tahun) <span class="text-danger">*</span></label>
                <input type="number" id="masa_retensi" name="masa_retensi" class="form-control" value="3">
                <small class="text-muted">
                    Arsip akan dapat dinonaktifkan setelah masa retensi berakhir
                </small>
            </div>

            {{-- BARIS 6: DOKUMEN --}}
            <div class="form-group">
                <label>Dokumen yang Dipilih <span class="text-danger">*</span></label>

                <div class="border rounded p-4 text-center bg-light">
                    <i class="far fa-file-alt fa-2x mb-2 text-muted"></i>
                    <p class="mb-0 text-muted">Belum ada dokumen yang dipilih</p>
                </div>

                <div class="row mt-3">
                    <div class="col-md-6 mb-2">
                        <button type="button" class="btn btn-primary btn-block">
                            <i class="fas fa-list"></i> Pilih dari Daftar Dokumen
                        </button>
                    </div>
                    <div class="col-md-6 mb-2">
                        <button type="button" class="btn btn-secondary btn-block">
                            <i class="fas fa-upload"></i> Upload Dokumen Baru
                        </button>
                    </div>
                </div>
            </div>

        </div>

        {{-- KANAN --}}
        <div class="col-md-4">
            <div class="card">
                <div class="card-header">
                    <h4>Ringkasan</h4>
                </div>
                <div class="card-body">

                    <div class="d-flex justify-content-between mb-2">
                        <span>Judul Berkas</span>
                        <span id="ringkasan-judul"></span>
                    </div>

                    <div class="d-flex justify-content-between mb-2">
                        <span>Jumlah Dokumen</span>
                        <strong>0</strong>
                    </div>
                    <hr>

                    <div class="d-flex justify-content-between mb-2">
                        <span>Kode Klasifikasi</span>
                        <span id="ringkasan-kode"></span>
                    </div>

                    <div class="d-flex justify-content-between mb-2">
                        <span>SKKAA</span>
                        <span id="ringkasan-skkaa" class="badge"></span>
                    </div>

                    <div class="d-flex justify-content-between mb-2">
                        <span>Unit Cipta</span>
                        <strong id="ringkasan-unit"></strong>
                    </div>

                    <div class="d-flex justify-content-between mb-4">
                        <span>Masa Retensi</span>
                        <strong id="ringkasan-retensi"></strong>
                    </div>

                    <button type="submit" name="action" value="draft" class="btn btn-secondary btn-block mb-2">
                        <i class="fas fa-save"></i> Simpan Draft
                    </button>

                    <button type="submit" name="action" value="submit" class="btn btn-primary btn-block">
                        <i class="fas fa-folder-plus"></i> Buat Arsip
                    </button>

                </div>
            </div>
        </div>
    </div>
</form>
