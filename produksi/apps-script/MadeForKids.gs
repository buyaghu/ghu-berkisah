/**
 * Ghu Berkisah — penanda otomatis "Dibuat untuk anak-anak".
 *
 * Dijalankan di Google Apps Script milik akun Google channel Ghu Berkisah,
 * dengan pemicu waktu (tiap 10 menit). Tidak menyimpan token apa pun:
 * Apps Script memakai login Google pemilik channel.
 *
 * Yang dilakukan: memeriksa 25 unggahan terbaru channel. Video yang
 * selfDeclaredMadeForKids-nya belum true diubah menjadi true.
 * Privasi (private/public) dan publishAt TIDAK diubah, hanya dipertahankan.
 * Publikasi tetap dikerjakan sesi 16.30 / Buya.
 */
const BATAS_VIDEO = 25;
const BAHASA = 'id'; // bahasa audio & metadata semua video Ghu Berkisah

function tandaiDibuatUntukAnak() {
  const ch = YouTube.Channels.list('contentDetails', { mine: true });
  if (!ch.items || !ch.items.length) throw new Error('Channel tidak ditemukan untuk akun ini.');
  const uploads = ch.items[0].contentDetails.relatedPlaylists.uploads;

  const pl = YouTube.PlaylistItems.list('contentDetails', { playlistId: uploads, maxResults: BATAS_VIDEO });
  const ids = (pl.items || []).map(function (i) { return i.contentDetails.videoId; });
  if (!ids.length) return;

  const vids = YouTube.Videos.list('status,snippet', { id: ids.join(',') });
  (vids.items || []).forEach(function (v) {
    perbaikiBahasa(v);
    const s = v.status;
    if (s.selfDeclaredMadeForKids === true) return;
    if (s.uploadStatus !== 'processed' && s.uploadStatus !== 'uploaded') return;

    // part=status menimpa semua field status: salin nilai lama agar tidak berubah.
    const status = {
      privacyStatus: s.privacyStatus,
      selfDeclaredMadeForKids: true,
      embeddable: s.embeddable,
      publicStatsViewable: s.publicStatsViewable,
      license: s.license
    };
    if (s.publishAt) status.publishAt = s.publishAt;
    if (s.containsSyntheticMedia !== undefined) status.containsSyntheticMedia = s.containsSyntheticMedia;

    YouTube.Videos.update({ id: v.id, status: status }, 'status');
    console.log('Ditandai untuk anak: ' + v.id + ' | ' + v.snippet.title);
  });
}

/**
 * Set bahasa audio & bahasa metadata ke Indonesia bila belum.
 * part=snippet menimpa semua field snippet: judul, deskripsi, tag, kategori disalin apa adanya.
 */
function perbaikiBahasa(v) {
  const sn = v.snippet;
  if (sn.defaultAudioLanguage === BAHASA && sn.defaultLanguage === BAHASA) return;
  const snippet = {
    title: sn.title,
    description: sn.description,
    categoryId: sn.categoryId,
    defaultLanguage: BAHASA,
    defaultAudioLanguage: BAHASA
  };
  if (sn.tags) snippet.tags = sn.tags;
  YouTube.Videos.update({ id: v.id, snippet: snippet }, 'snippet');
  console.log('Bahasa diset Indonesia: ' + v.id + ' | ' + sn.title);
}

/** Jalankan sekali secara manual untuk memasang pemicu tiap 10 menit. */
function pasangPemicu() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'tandaiDibuatUntukAnak') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('tandaiDibuatUntukAnak').timeBased().everyMinutes(10).create();
}
