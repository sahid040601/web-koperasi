# Database production

Gunakan PostgreSQL/Supabase.

Environment variables:
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...

Jangan simpan password user sebagai plaintext. Gunakan bcrypt atau Argon2 di backend.
Jangan mengandalkan localStorage/frontend untuk keamanan role. Semua endpoint harus memvalidasi role di server.

Role:
manager = full control
admin = operational administration
kasir = cashier/sales
pengawas = read-only
unitusaha = goods receipt input only


## Alamat Koperasi
Kp. Cijeruk RT/RW 09/03, Ds. Cijeruk, Kec. Mekar Baru, Kab. Tangerang, Banten 15550
