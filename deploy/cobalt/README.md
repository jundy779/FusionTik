# Server cadangan (cobalt)

FusionTik mengambil data dari TikWM. Kalau TikWM gagal, FusionTik memakai server
[cobalt](https://github.com/imputnet/cobalt) milik sendiri, asalkan sudah dipasang dan
alamatnya diisi di Vercel.

Yang dibutuhkan: VPS dengan Docker Compose dan nginx, plus satu subdomain yang mengarah ke
IP VPS. Contoh di bawah memakai `cobalt.contoh.id`. Ganti dengan subdomain aslinya.

## 1. Salin file ke VPS

```bash
sudo mkdir -p /opt/fusiontik-cobalt && cd /opt/fusiontik-cobalt
sudo curl -fsSLO https://raw.githubusercontent.com/jundy779/FusionTik/main/deploy/cobalt/docker-compose.yml
```

## 2. Isi domain dan buat API key

```bash
echo "COBALT_DOMAIN=cobalt.contoh.id" | sudo tee .env
KEY=$(cat /proc/sys/kernel/random/uuid)
echo "{\"$KEY\":{\"name\":\"fusiontik\",\"limit\":\"unlimited\",\"allowedServices\":[\"tiktok\"]}}" | sudo tee keys.json > /dev/null
echo "API key: $KEY"
```

Simpan API key itu untuk langkah 5. Jangan pernah commit `keys.json` atau `.env`.

## 3. Jalankan

Pastikan port 9000 belum dipakai: `sudo ss -ltnp | grep :9000`. Kalau sudah dipakai, ganti
angka port pertama di `docker-compose.yml`, misalnya `127.0.0.1:9010:9000`, lalu sesuaikan
`proxy_pass` di langkah 4.

```bash
sudo docker compose up -d
curl -s http://127.0.0.1:9000/
```

## 4. Pasang HTTPS

Buat file `/etc/nginx/sites-available/fusiontik-cobalt.conf`:

```nginx
server {
    listen 80;
    server_name cobalt.contoh.id;

    location / {
        proxy_pass http://127.0.0.1:9000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_buffering off;
        proxy_read_timeout 300s;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/fusiontik-cobalt.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d cobalt.contoh.id
```

HTTPS wajib, karena browser memblokir unduhan HTTP dari situs HTTPS.

## 5. Sambungkan ke FusionTik

Di Vercel, buka project `fusiontik`, Settings, Environment Variables, lalu isi:

| Nama | Isi |
|---|---|
| `COBALT_API_URL` | `https://cobalt.contoh.id/` |
| `COBALT_API_KEY` | API key dari langkah 2 |

Setelah itu **redeploy**, karena alamat cobalt ikut masuk ke Content Security Policy saat build.

## Merawat

```bash
cd /opt/fusiontik-cobalt
sudo docker compose pull && sudo docker compose up -d   # perbarui
sudo docker compose logs --tail 50                      # lihat log
```

Video dari jalur cadangan mengalir lewat VPS ini, jadi memakai kuota bandwidth VPS. Foto slide
tetap diambil langsung dari CDN TikTok.
