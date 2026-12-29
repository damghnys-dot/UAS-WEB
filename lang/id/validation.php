<?php

return [
    'after_or_equal' => ':Attribute harus sama dengan atau setelah :date.',
    'array' => ':Attribute harus berupa daftar.',
    'between' => [
        'numeric' => ':Attribute harus antara :min dan :max.',
    ],
    'boolean' => ':Attribute harus bernilai benar atau salah.',
    'confirmed' => 'Konfirmasi :attribute tidak cocok.',
    'date_format' => ':Attribute harus berupa tanggal yang valid (format :format).',
    'distinct' => ':Attribute tidak boleh sama dengan baris lain.',
    'email' => ':Attribute harus berupa alamat email yang valid.',
    'enum' => ':Attribute yang dipilih tidak valid.',
    'exists' => ':Attribute yang dipilih tidak ditemukan.',
    'integer' => ':Attribute harus berupa bilangan bulat.',
    'max' => [
        'array' => ':Attribute maksimal berisi :max baris.',
        'numeric' => ':Attribute maksimal :max.',
        'string' => ':Attribute maksimal :max karakter.',
    ],
    'min' => [
        'array' => ':Attribute minimal berisi :min baris.',
        'numeric' => ':Attribute minimal :min.',
        'string' => ':Attribute minimal :min karakter.',
    ],
    'regex' => 'Format :attribute tidak valid.',
    'required' => ':Attribute wajib diisi.',
    'string' => ':Attribute harus berupa teks.',
    'unique' => ':Attribute sudah digunakan.',

    'attributes' => [
        'name' => 'nama',
        'nim' => 'NIM',
        'email' => 'email',
        'password' => 'kata sandi',
        'description' => 'deskripsi',
        'category_id' => 'kategori',
        'code' => 'kode',
        'location' => 'lokasi',
        'stock' => 'stok',
        'condition' => 'kondisi',
        'purpose' => 'keperluan',
        'loan_date' => 'tanggal pinjam',
        'due_date' => 'tanggal kembali',
        'items' => 'daftar alat',
        'items.*.item_id' => 'alat',
        'items.*.quantity' => 'jumlah',
        'status' => 'status',
        'role' => 'peran',
        'admin_note' => 'catatan admin',
        'search' => 'pencarian',
        'per_page' => 'jumlah per halaman',
    ],

    'values' => [
        'loan_date' => ['today' => 'hari ini'],
    ],
];
