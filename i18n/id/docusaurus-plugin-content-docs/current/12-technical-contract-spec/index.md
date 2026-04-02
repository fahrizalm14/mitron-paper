---
title: Spesifikasi Kontrak Teknis
slug: /technical-contract-spec
---

# Spesifikasi Kontrak Teknis

Bagian ini menjelaskan implementasi on-chain dan tingkat kontrak yang dimaksud untuk MITRON.

Tujuannya adalah mendefinisikan bagaimana token, treasury, vesting, dan logika burn seharusnya berperilaku secara teknis sehingga proyek dapat dibangun, direview, dan diaudit dengan ambiguitas yang lebih kecil.

Bab ini harus dibaca sebagai dokumen batas implementasi. Bab ini mendefinisikan tingkat spesifisitas yang diperlukan sebelum pengembangan kontrak dapat dianggap cukup disiplin untuk direview, diuji, dan diaudit di masa depan.

## Prinsip Teknis

- jaga logika kontrak tetap minimal dan mudah diaudit
- pisahkan logika token dari operasi koperasi
- hindari kompleksitas yang tidak perlu pada kontrak inti
- buat tindakan mint, burn, dan treasury menjadi eksplisit
- pastikan permission berbasis peran dijelaskan dengan tegas

Prinsip-prinsip ini ada untuk mengurangi dua sumber kegagalan yang umum: kompleksitas teknis yang tidak perlu dan kekuasaan diskresioner yang tidak perlu. Sistem kontrak yang sulit dijelaskan biasanya juga sulit dikelola dan sulit diaudit.

## Tujuan Implementasi

- membuat token dapat digunakan dalam alur kerja nyata
- menjaga perubahan pasokan tetap terlihat dan terkontrol
- melindungi tindakan treasury dengan governance
- membuat vesting dapat ditegakkan secara on-chain
- memastikan setiap tindakan material meninggalkan jejak audit

Tujuan-tujuan ini mengimplikasikan bahwa sistem teknis harus lebih mengutamakan kejelasan daripada kebaruan. Tujuan kontrak adalah membuat kebijakan ekosistem dapat ditegakkan dan direview, bukan memaksimalkan kecanggihan desain.

## Asumsi Deployment

Implementasi referensi ini mengasumsikan:
- jaringan yang kompatibel dengan EVM atau lingkungan standar yang setara
- event token dan treasury yang dapat dibaca publik
- permission berbasis peran untuk tindakan sensitif
- kontrol di tingkat kontrak yang dapat direview sebelum peluncuran

Jika asumsi-asumsi ini berubah, implementasi perlu dipertimbangkan ulang sebelum deployment, bukan ditambal setelah peluncuran.

## Tujuan Bagian Ini

Bagian ini dimaksudkan untuk memandu engineering, review keamanan, dan perencanaan implementasi.

Ini bukan spesifikasi kode yang sepenuhnya final, tetapi harus cukup detail agar developer memahami arsitektur kontrak yang dimaksud tanpa menebak perilaku inti.

## Apa Yang Bukan Menjadi Tujuan Bagian Ini

- bukan smart contract final yang sudah diaudit
- bukan jaminan deployment
- bukan pengganti review keamanan
- bukan otorisasi hukum untuk meluncurkan sistem

Pembedaan ini penting. White paper dapat mendefinisikan niat dan batasan, tetapi kesiapan produksi tetap bergantung pada review desain kontrak, cakupan pengujian, analisis keamanan, dan governance operasional.

## Standar Token

MITRON sebaiknya menggunakan model token fungible yang standar dan didukung luas.

Standar referensi:
- jenis token: token ekosistem fungible
- gaya implementasi: standar mirip ERC-20 pada chain yang kompatibel dengan EVM, atau padanan yang setara pada jaringan yang dipilih
- decimals: ditetapkan saat kontrak dideploy
- model pasokan: capped atau maksimum pasokan tetap

Sebelum implementasi, proyek harus menjawab:
- jaringan mana yang menjadi target deployment utama
- apakah upgradeability diperlukan
- apakah fungsi pause diperbolehkan
- alamat mana yang menerima alokasi awal
- apakah transfer langsung tidak dibatasi sejak hari pertama

Pertanyaan-pertanyaan ini harus diselesaikan sebelum kontrak memasuki tahap audit. Jika jawabannya dibiarkan terbuka terlalu lama, permukaan implementasi tetap tidak stabil dan review menjadi kurang bermakna.

## Kontrak Inti

Rangkaian kontrak yang disarankan:

| Kontrak | Tanggung Jawab |
|---|---|
| Token contract | Saldo MITRON, transfer, aturan pasokan |
| Treasury contract | Cadangan yang dikendalikan dan logika pencairan |
| Vesting contract | Lockup dan pelepasan alokasi insider atau strategis |
| Burn controller | Aturan eksekusi burn dan pencatatan event |
| Governance contract | Voting, persetujuan, dan aktivasi kebijakan |

Setiap kontrak sebaiknya hanya mengekspose permission minimum yang diperlukan untuk perannya.

Tujuan arsitekturnya adalah pemisahan tanggung jawab yang bersih. Treasury tidak boleh memiliki logika token yang arbitrer. Eksekusi burn tidak boleh mem-bypass governance. Vesting tidak boleh bergantung pada janji off-chain. Governance tidak boleh diam-diam mewarisi kewenangan yang tidak pernah didefinisikan secara publik.

## Logika Mint dan Burn

Jika token menggunakan fixed supply, minting harus dinonaktifkan setelah deployment.

Burn dapat terjadi melalui:
- burn langsung dari treasury
- buyback and burn
- event burn yang dipicu performa

Setiap event burn harus menghasilkan catatan on-chain yang jelas:
- jumlah yang dibakar
- wallet sumber
- timestamp
- pemicu kebijakan
- total supply sebelum dan sesudah

Jika buyback-and-burn digunakan, urutan persetujuan, eksekusi, dan burn final harus dapat diaudit secara independen. Jika burn langsung dari treasury yang digunakan, alasannya tetap perlu cukup transparan agar peninjau dapat merekonstruksi mengapa event itu terjadi.

## Treasury dan Vesting

Aturan treasury harus mensyaratkan:
- permission wallet yang eksplisit
- persetujuan pengeluaran yang berbasis kebijakan
- pelaporan cadangan
- multi-approval untuk transfer besar
- pemisahan dana operasional dan dana strategis

Vesting harus diimplementasikan dengan kontrak yang dapat ditegakkan atau jadwal lock yang tidak bisa di-bypass melalui transfer manual.

Dalam praktiknya, treasury dan vesting adalah tempat di mana janji naratif paling sering gagal. Jika dua sistem ini tidak dapat ditegakkan, maka tokenomics secara keseluruhan akan kehilangan kredibilitas.

## Eksekusi Governance dan Audit

Governance harus mendefinisikan bagaimana proposal berubah menjadi tindakan kontrak yang dapat dieksekusi, siapa yang menyerahkan tindakan yang telah disetujui, dan bagaimana perubahan keadaan akhir diungkapkan.

Sistem kontrak harus mengeluarkan event untuk setiap tindakan utama:
- token transfer
- mint
- burn
- transfer treasury
- pelepasan vesting
- persetujuan governance
- eksekusi governance

Desain event dan visibilitas status harus dibangun ke dalam arsitektur sejak awal jika sistem ingin kredibel di mata mitra, kontributor, dan peninjau.

## Kesimpulan Teknis

Lapisan kontrak harus membuat kebijakan lebih mudah ditegakkan, bukan lebih sulit dijelaskan. Jika desain teknis menimbulkan ambiguitas tentang hak, kendali treasury, atau perilaku pasokan, desain tersebut harus disederhanakan sebelum kode dianggap siap produksi.
