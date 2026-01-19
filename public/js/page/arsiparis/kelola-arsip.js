let fileBuffer = new DataTransfer();
const uploadInput = document.getElementById('upload-dokumen');


document.addEventListener('DOMContentLoaded', function () {

    const el = (id) => document.getElementById(id);

    const kode     = el('kode_klasifikasi');
    const judul    = el('judul_berkas');
    const skkaa    = el('skkaa');
    const unit     = el('unit_cipta');
    const retensi  = el('masa_retensi');

    if (!kode) return; // halaman lain, stop

    // KODE KLASIFIKASI
    kode.addEventListener('input', () => {
        el('ringkasan-kode').innerText = kode.value || '-';
    });

    // JUDUL
    judul.addEventListener('input', () => {
        el('ringkasan-judul').innerText = judul.value || '-';
    });

    // SKKAA
    skkaa.addEventListener('change', () => {
        const badge = el('ringkasan-skkaa');
        badge.innerText = skkaa.value || '-';

        badge.className = 'badge';
        if (skkaa.value === 'BIASA') badge.classList.add('badge-success');
        if (skkaa.value === 'TERBATAS') badge.classList.add('badge-warning');
        if (skkaa.value === 'RAHASIA') badge.classList.add('badge-danger');
    });

    // UNIT CIPTA
    unit.addEventListener('change', () => {
        el('ringkasan-unit').innerText = unit.value || '-';
    });

    // MASA RETENSI
    retensi.addEventListener('input', () => {
        el('ringkasan-retensi').innerText =
            (retensi.value || 0) + ' Tahun';
    });

});

document.addEventListener('DOMContentLoaded', function () {

    const el = (id) => document.getElementById(id);

    const kode     = el('kode_klasifikasi');
    const judul    = el('judul_berkas');
    const skkaa    = el('skkaa');
    const unit     = el('unit_cipta');
    const retensi  = el('masa_retensi');

    if (!kode) return; // halaman lain, stop

    // 🔥 INISIALISASI RINGKASAN DARI DATA EDIT
    if (kode.value) el('ringkasan-kode').innerText = kode.value;
    if (judul.value) el('ringkasan-judul').innerText = judul.value;
    if (unit.value) el('ringkasan-unit').innerText = unit.value;
    if (retensi.value) el('ringkasan-retensi').innerText = retensi.value + ' Tahun';
    
    if (skkaa.value) {
        const badge = el('ringkasan-skkaa');
        badge.innerText = skkaa.value;
        badge.className = 'badge';
        if (skkaa.value === 'BIASA') badge.classList.add('badge-success');
        if (skkaa.value === 'TERBATAS') badge.classList.add('badge-warning');
        if (skkaa.value === 'RAHASIA') badge.classList.add('badge-danger');
    }

    // KODE KLASIFIKASI
    kode.addEventListener('input', () => {
        el('ringkasan-kode').innerText = kode.value || '-';
    });

    // ... rest of the code remains the same
});

uploadInput.addEventListener('change', function() {
    let totalSize = 0;
    const maxSize = 50 * 1024 * 1024; // 50MB
    
    for (let file of this.files) {
        totalSize += file.size;
    }
    
    if (totalSize > maxSize) {
        alert('Total ukuran file tidak boleh lebih dari 50MB!');
        this.value = ''; // Reset input
        return false;
    }
});

document.getElementById('upload-dokumen').addEventListener('change', function () {

    const newBuffer = new DataTransfer();
    let duplicateFound = false;

    // simpan file lama
    Array.from(fileBuffer.files).forEach(file => {
        newBuffer.items.add(file);
    });

    // tambahkan file baru (cek duplikat)
    Array.from(this.files).forEach(file => {
        if (isDuplicateFile(file, fileBuffer.files)) {
            duplicateFound = true;
        } else {
            newBuffer.items.add(file);
        }
    });

    if (duplicateFound) {
        Swal.fire({
            toast: true,
            position: 'bottom-end',
            icon: 'warning',
            title: 'Dokumen duplikat tidak ditambahkan',
            showConfirmButton: false,
            timer: 3500,
            timerProgressBar: true,

            background: '#fdecea',
            color: '#856404',
            iconColor: '#dc3545',

            showClass: {
                popup: 'animate__animated animate__slideInUp'
            },
            hideClass: {
                popup: 'animate__animated animate__fadeOut'
            }
        });
    }

    fileBuffer = newBuffer;
    this.files = fileBuffer.files;

    renderFileList();
});

function isDuplicateFile(newFile, existingFiles) {
    return Array.from(existingFiles).some(file =>
        file.name === newFile.name &&
        file.size === newFile.size &&
        file.lastModified === newFile.lastModified
    );
}

function renderFileList() {

    updateRingkasanJumlah();

    const emptyState = document.getElementById('empty-dokumen');
    const list = document.getElementById('list-dokumen');

    list.innerHTML = '';

    if (fileBuffer.files.length === 0) {
        emptyState.classList.remove('d-none');
        list.classList.add('d-none');
        return;
    }

    emptyState.classList.add('d-none');
    list.classList.remove('d-none');

    Array.from(fileBuffer.files).forEach((file, index) => {

        const icon = file.type.includes('pdf')
            ? 'fa-file-pdf text-danger'
            : file.type.includes('image')
            ? 'fa-file-image text-info'
            : file.type.includes('word')
            ? 'fa-file-word text-primary'
            : 'fa-file-alt text-secondary';

        const sizeKB = (file.size / 1024).toFixed(1);
        const size = sizeKB > 1024
            ? (sizeKB / 1024).toFixed(2) + ' MB'
            : sizeKB + ' KB';

        list.innerHTML += `
        <div class="border rounded p-2 mb-2 bg-white">
            <div class="form-row align-items-center">

                <div class="col-md-4">
                    <input type="text"
                        name="judul_dokumen[]"
                        class="form-control form-control-sm"
                        placeholder="Judul dokumen">
                </div>

                <div class="col-md-1 text-center">
                    <button type="button"
                            class="btn btn-sm btn-outline-primary"
                            onclick="triggerReplace(${index})"
                            title="Ganti file">
                        <i class="fas fa-file-upload"></i>
                    </button>

                    <input type="file"
                        class="d-none"
                        id="replace-file-${index}"
                        onchange="replaceFile(event, ${index})">
                </div>

                <div class="col-md-5 small d-flex align-items-center"
                    style="max-width: 100%; overflow: hidden;"
                    title="${file.name}">

                    <div class="d-flex align-items-center" style="max-width: 100%; overflow: hidden;">
                        <i class="fas ${icon} mr-2 flex-shrink-0"></i>

                        <span class="text-truncate d-inline-block"
                            style="max-width: 260px;"
                            title="${file.name}">
                            ${file.name}
                        </span>
                    </div>

                    <span class="ml-3 text-muted small flex-shrink-0">
                        ${size}
                    </span>
                </div>

                <!-- TOMBOL HAPUS (POJOK KANAN) -->
                <div class="col-md-2 text-right">
                    <button type="button"
                            class="btn btn-sm btn-light text-danger"
                            onclick="removeFile(${index})"
                            title="Hapus dokumen">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

            </div>
        </div>`;
    });

    // 🔥 sinkronkan ke input
    document.getElementById('upload-dokumen').files = fileBuffer.files;
}

function updateRingkasanJumlah() {
    const newDocsCount = fileBuffer.files.length;
    const existingDocsCount = document.querySelectorAll('.dokumen-item').length || 0;
    const totalCount = existingDocsCount + newDocsCount;
    
    document.getElementById('ringkasan-jumlah').innerText = totalCount;
}

function removeFile(index) {
    const newBuffer = new DataTransfer();

    Array.from(fileBuffer.files).forEach((file, i) => {
        if (i !== index) {
            newBuffer.items.add(file);
        }
    });

    fileBuffer = newBuffer;

    const input = document.getElementById('upload-dokumen');
    input.files = fileBuffer.files;

    renderFileList();
}

function triggerReplace(index) {
    document.getElementById(`replace-file-${index}`).click();
}

function replaceFile(event, index) {
    const newFile = event.target.files[0];
    if (!newFile) return;

    const filesExceptCurrent = Array.from(fileBuffer.files)
        .filter((_, i) => i !== index);

    if (isDuplicateFile(newFile, filesExceptCurrent)) {
        Swal.fire({
            toast: true,
            position: 'bottom-end',
            icon: 'warning',
            title: 'Dokumen duplikat tidak ditambahkan',
            showConfirmButton: false,
            timer: 3500,
            timerProgressBar: true,

            background: '#fdecea',
            color: '#856404',
            iconColor: '#dc3545',

            showClass: {
                popup: 'animate__animated animate__slideInUp'
            },
            hideClass: {
                popup: 'animate__animated animate__fadeOut'
            }
        });
        event.target.value = '';
        return;
    }

    const newBuffer = new DataTransfer();

    Array.from(fileBuffer.files).forEach((file, i) => {
        newBuffer.items.add(i === index ? newFile : file);
    });

    fileBuffer = newBuffer;
    document.getElementById('upload-dokumen').files = fileBuffer.files;

    renderFileList();
}

function lihatDetail(btn) {
    const id = btn.dataset.id;

    fetch(`/arsiparis/arsip/${id}/detail`)
        .then(res => res.json())
        .then(data => {

            // HEADER
            document.getElementById('detail-judul').innerText = data.judul_berkas;
            document.getElementById('detail-kode-arsip').innerText =
                (data.status === 'DRAFT' ? 'DRAFT' : 'ARS') + '-' + data.id;

            document.getElementById('detail-status').innerText = data.status;
            document.getElementById('detail-skkaa').innerText = data.skkaa;

            // BODY
            document.getElementById('detail-uraian').innerText = data.uraian || '-';
            document.getElementById('detail-kode').innerText = data.kode_klasifikasi;
            document.getElementById('detail-unit').innerText = data.unit_cipta;
            document.getElementById('detail-jumlah').innerText =
                data.dokumens.length + ' Dokumen';
            document.getElementById('detail-retensi').innerText =
                data.masa_retensi + ' Tahun';

            // DOKUMEN
            let html = '';
            if (data.dokumens.length === 0) {
                html = `<div class="text-muted">Tidak ada dokumen</div>`;
            } else {
                data.dokumens.forEach(d => {
                    html += `
                        <a href="/storage/${d.path_file}" target="_blank"
                           class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                            <div>
                                <strong>${d.judul_dokumen}</strong><br>
                                <small class="text-muted">
                                    ${(d.ukuran / 1024 / 1024).toFixed(2)} MB
                                </small>
                            </div>
                            <span class="btn btn-sm btn-primary">
                                <i class="fas fa-download"></i> Unduh
                            </span>
                        </a>
                    `;
                });
            }

            document.getElementById('daftar-dokumen').innerHTML = html;

            $('#detailModal').modal('show');
        })
        .catch(() => alert('Gagal memuat detail arsip'));
}

function lihatDokumen(url, filename, extension) {
    // 🔥 DEBUG: Log URL yang dipanggil
    console.log('=== DEBUG LIHAT DOKUMEN ===');
    console.log('URL:', url);
    console.log('Filename:', filename);
    console.log('Extension:', extension);
    console.log('========================');
    
    const modalTitle = document.getElementById('previewModalTitle');
    const modalBody = document.getElementById('previewModalBody');
    
    modalTitle.innerHTML = `<i class="fas fa-eye mr-2"></i>${filename}`;
    
    // Reset content dengan loading
    modalBody.innerHTML = `
        <div class="d-flex justify-content-center align-items-center" style="min-height: 400px;">
            <div class="spinner-border text-primary" role="status">
                <span class="sr-only">Loading...</span>
            </div>
        </div>
    `;
    
    // Show modal
    $('#previewModal').modal('show');
    
    // Normalize extension
    const ext = extension.toLowerCase();
    
    // Small delay to ensure modal is visible
    setTimeout(() => {
        // Load content based on file type
        if (ext === 'pdf') {
            // Preview PDF
            modalBody.innerHTML = `
                <div style="width: 100%; height: 70vh;">
                    <iframe src="${url}" 
                           style="width: 100%; height: 100%; border: none;"
                           title="${filename}"
                           onerror="console.error('Failed to load PDF:', '${url}')">
                    </iframe>
                </div>
            `;
        } else if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(ext)) {
            // Preview Image
            modalBody.innerHTML = `
                <div style="width: 100%; max-height: 70vh; overflow: auto; display: flex; justify-content: center; align-items: center; background: #f8f9fa; padding: 20px;">
                    <img src="${url}" 
                         class="img-fluid" 
                         alt="${filename}"
                         style="max-width: 100%; max-height: 65vh; object-fit: contain; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"
                         onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'text-center py-5\\'><i class=\\'fas fa-exclamation-triangle fa-3x text-warning mb-3\\'></i><h5>Gagal Memuat Gambar</h5><p class=\\'text-muted\\'>URL: ${url}</p></div>';">
                </div>
            `;
        } else if (['doc', 'docx'].includes(ext)) {
            // Word documents - provide download option
            modalBody.innerHTML = `
                <div class="text-center py-5">
                    <i class="fas fa-file-word fa-5x text-primary mb-4"></i>
                    <h5 class="mb-2">Dokumen Microsoft Word</h5>
                    <p class="text-muted mb-4">Preview tidak tersedia untuk file Word.<br>Silakan download untuk melihat isinya.</p>
                    <a href="${url}" download="${filename}" class="btn btn-primary btn-lg">
                        <i class="fas fa-download mr-2"></i>Download Dokumen
                    </a>
                </div>
            `;
        } else if (['xls', 'xlsx'].includes(ext)) {
            // Excel documents
            modalBody.innerHTML = `
                <div class="text-center py-5">
                    <i class="fas fa-file-excel fa-5x text-success mb-4"></i>
                    <h5 class="mb-2">Dokumen Microsoft Excel</h5>
                    <p class="text-muted mb-4">Preview tidak tersedia untuk file Excel.<br>Silakan download untuk melihat isinya.</p>
                    <a href="${url}" download="${filename}" class="btn btn-success btn-lg">
                        <i class="fas fa-download mr-2"></i>Download Dokumen
                    </a>
                </div>
            `;
        } else {
            // Other file types
            modalBody.innerHTML = `
                <div class="text-center py-5">
                    <i class="fas fa-file fa-5x text-secondary mb-4"></i>
                    <h5 class="mb-2">Preview Tidak Tersedia</h5>
                    <p class="text-muted mb-4">Tipe file <strong>${ext.toUpperCase()}</strong> tidak dapat di-preview.<br>Silakan download untuk melihat isinya.</p>
                    <a href="${url}" download="${filename}" class="btn btn-primary btn-lg">
                        <i class="fas fa-download mr-2"></i>Download File
                    </a>
                </div>
            `;
        }
    }, 100);
}

/**
 * HAPUS DOKUMEN YANG SUDAH ADA
 */
function hapusDokumen(dokumenId) {
    Swal.fire({
        title: 'Hapus Dokumen?',
        text: "Dokumen yang dihapus tidak dapat dikembalikan!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Ya, Hapus!',
        cancelButtonText: 'Batal',
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            // Show loading
            Swal.fire({
                title: 'Menghapus...',
                text: 'Mohon tunggu',
                allowOutsideClick: false,
                allowEscapeKey: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });
            
            // Send delete request
            fetch(`/arsiparis/arsip/dokumen/${dokumenId}`, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content'),
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Remove element from DOM
                    const dokumenElement = document.getElementById(`dokumen-${dokumenId}`);
                    if (dokumenElement) {
                        dokumenElement.style.transition = 'opacity 0.3s';
                        dokumenElement.style.opacity = '0';
                        
                        setTimeout(() => {
                            dokumenElement.remove();
                            
                            // Update count
                            updateExistingDocCount();
                            
                            // Check if no documents left
                            const existingDocs = document.getElementById('existing-documents');
                            if (existingDocs && existingDocs.querySelectorAll('.dokumen-item').length === 0) {
                                document.querySelector('.form-group:has(#existing-documents)')?.remove();
                            }
                        }, 300);
                    }
                    
                    // Show success message
                    Swal.fire({
                        toast: true,
                        position: 'top-end',
                        icon: 'success',
                        title: 'Dokumen berhasil dihapus',
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true
                    });
                } else {
                    throw new Error(data.message || 'Gagal menghapus dokumen');
                }
            })
            .catch(error => {
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal!',
                    text: error.message || 'Terjadi kesalahan saat menghapus dokumen',
                    confirmButtonColor: '#3085d6'
                });
            });
        }
    });
}

/**
 * UPDATE JUMLAH DOKUMEN YANG SUDAH ADA
 */
function updateExistingDocCount() {
    const existingDocs = document.querySelectorAll('.dokumen-item').length;
    const countElement = document.getElementById('existing-doc-count');
    
    if (countElement) {
        countElement.textContent = existingDocs;
    }
    
    // Update ringkasan juga
    const newDocsCount = fileBuffer.files.length;
    const totalCount = existingDocs + newDocsCount;
    
    const ringkasanJumlah = document.getElementById('ringkasan-jumlah');
    if (ringkasanJumlah) {
        ringkasanJumlah.textContent = totalCount;
    }
}

// Tambahkan di event submit form
document.querySelector('form').addEventListener('submit', function(e) {
    const submitBtn = e.submitter; // Tombol yang diklik
    
    // Disable tombol dan tampilkan loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sedang menyimpan...';
    
    // Optional: Tampilkan overlay loading
    const overlay = document.createElement('div');
    overlay.id = 'upload-overlay';
    overlay.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                    background: rgba(0,0,0,0.7); z-index: 9999; 
                    display: flex; align-items: center; justify-content: center;">
            <div style="background: white; padding: 30px; border-radius: 10px; text-align: center;">
                <i class="fas fa-spinner fa-spin fa-3x text-primary mb-3"></i>
                <h5>Sedang mengupload dokumen...</h5>
                <p class="text-muted">Mohon tunggu, jangan tutup halaman ini</p>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
});

document.getElementById('searchArsip').addEventListener('input', filterArsip);
        document.getElementById('filterStatus').addEventListener('change', filterArsip);
        document.getElementById('filterSKKAA').addEventListener('change', filterArsip);

        function filterArsip() {
            const search = document.getElementById('searchArsip').value.toLowerCase();
            const status = document.getElementById('filterStatus').value;
            const skkaa = document.getElementById('filterSKKAA').value;

            const items = document.querySelectorAll('.arsip-item');
            let visibleCount = 0;

            items.forEach(item => {
                const searchText = item.dataset.search;
                const itemStatus = item.dataset.status;
                const itemSkkaa = item.dataset.skkaa;

                const matchSearch = searchText.includes(search);
                const matchStatus = !status || itemStatus === status;
                const matchSkkaa = !skkaa || itemSkkaa === skkaa;

                if (matchSearch && matchStatus && matchSkkaa) {
                    item.style.display = '';
                    visibleCount++;
                } else {
                    item.style.display = 'none';
                }
            });

            // Show empty state if no results
            const container = document.getElementById('arsipContainer');
            let emptyState = container.querySelector('.empty-state');

            if (visibleCount === 0 && !emptyState) {
                emptyState = document.createElement('div');
                emptyState.className = 'col-12 text-center text-muted py-5 empty-state';
                emptyState.innerHTML = `
            <i class="fas fa-search fa-3x mb-3"></i>
            <p>Tidak ada arsip yang sesuai dengan filter</p>
        `;
                container.appendChild(emptyState);
            } else if (visibleCount > 0 && emptyState) {
                emptyState.remove();
            }
        }