<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenReaction

Doğru tepki GIF'ini veya resmini hızlıca bulun, favorilerinizi saklayın ve Discord'a yapıştırın. Windows ve Linux için.

Ücretsiz ve açık kaynaklıdır. İndirmeler, bu depodaki koddan GitHub tarafından oluşturulmuştur ve bunu kendiniz kontrol edebilirsiniz (bkz. [Kendiniz Kontrol Etme](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. English dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildi ve ardından
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz garip okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

Uygulama, cihazınızda varsa cihazınızın dilinde açılır, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** istediğiniz zaman değiştirir: bir arama kutusu içeren, katlanabilir bir menü, her dil kendi adıyla yazılmıştır. Tüm metin uygulamanın kendisindedir (`web/lang/`): hiçbir şey çevrimiçi çevrilmez ve hiçbir şey indirilmez.

## Özel Teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="(L1)"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="(L2)"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu kodla oluşturulan uygulamanın kendi arayüzüne aittir (adının yanındaki küçük *Web* etiketi, ekran görüntülerinin alındığı önizleme modudur). Arama sonuçlarının ekran görüntüsü kasıtlı olarak yok: başkalarının resimlerini gösterirlerdi.</sub>

## İlk Başlatma

Uygulamayı ilk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç Ayarı** her ayarı tek tek ekranlarda size sunar. Değiştirmediğiniz sürece hiçbir şey değişmez; **Başlangıç Ayarını Atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç Ayarı → **Başlangıç Ayarını Tekrar Çalıştır** tekrar gösterir. **Çıkışta Onayla** (Ayarlar, kapalı) X ve Çıkış'ın önce sormasını sağlar.

## Ne İşe Yarar

- **Kendi kelimelerinizle arama yapın** ("şaşkın pikachu", "yapım sonunda geçtiğinde ben"), GIF'ler, resimler veya her ikisi için.
- **Seçtiğiniz kaynaklar:** **Tenor**, **web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) ve kendi ücretsiz anahtarınızla **Klipy** veya **GIPHY**. **Başlangıçta hiçbiri açık değildir**: *Ayarlar → Kaynaklar* bölümünden seçin.
- **Güvenli arama:** yetişkin sonuçları, *Yetişkin sonuçları göster* seçeneğini açmadığınız sürece dışarıda kalır (kapalı).
- **Claude (isteğe bağlı, kapalı):** kendi Claude API anahtarınızla, Claude tanımladığınızı doğru aramalara ve meme adlarına dönüştürür, ardından adaylara bakar ve gerçek eşleşmeleri öne çıkarır. Aramalar başına Anthropic'e siz ödersiniz. Cevapları bu cihazda bir hafta saklanır, bu nedenle aynı aramayı tekrar yapmak ücretsizdir (*Claude'un saklanan cevaplarını unut* onları siler).
- **AI, siz istemediğiniz sürece gözden uzak kalır.** Ayarlar → **AI özelliklerini göster** başlangıçta kapalıdır: Açmadığınız sürece, uygulamada hiçbir yerde AI ile ilgili bir şey görünmez, her AI ayarı kapalıdır ve hiçbir şey bir AI'ye gönderilmez.
- **Sonra:** **Discord için kopyala** dosyayı doğrudan panoya kopyalar (Discord'da Ctrl+V ile yüklenir, hala animasyonlu; Linux'ta `wl-clipboard` veya `xclip` gereklidir, aksi takdirde bağlantısı kopyalanır ve uygulama bunu belirtir). **Kaydet**, **Favorilere ekle** (✕ birini kaldırır) veya **Bağlantıyı kopyala**.
- **Aramalarımı hatırla (isteğe bağlı, kapalı):** son aramalarınız, yalnızca bu cihazda arama kutusunun altında (✕ birini unutur, Hepsini temizle hepsini unutur). Kapalı: aramadan sonra hiçbir şey saklanmaz. Kapalı hale getirmek, saklananları unutma seçeneğini sorar.
- **Sonuçlarda GIF'leri oynat (isteğe bağlı, kapalı):** kapalıyken, sonuçlar birine tıklayana kadar hareketsiz resimlerdir (daha az veri). Yüklenemeyen bir GIF veya resim *Yüklenemedi* der.
- **Güncellemeler:** *Güncellemeleri kontrol et* (üstteki düğme). *Uygulama açıldığında güncellemeleri kontrol et* ve *Güncellemeleri kontrol ettiğimde hemen yükle* (Ayarlar → Güncellemeler) isteğe bağlıdır (kapalı).
- **Görünümünüz:** Açık, Koyu ve AMOLED temaları, metin boyutu, sistem tepsisi seçenekleri ve *Windows ile başlat* (Linux: *Oturum açtığımda başlat*), hepsi kapalıdır. Linux'ta sistem tepsisi simgesi AppIndicator desteği gerektirir (GNOME'da bir uzantı).

**Her şey kapalı başlar.** İlk açtığınızda her kaynak ve Ayarlar'daki her anahtar kapalıdır ve uygulama bir arama yapana veya *Güncellemeleri kontrol et* düğmesine basana kadar çevrimiçi olmaz. Tema, bir tane seçene kadar cihazınızın açık/koyu ayarını takip eder.

## İndirin ve çalıştırın

### Windows 10 / 11 (64-bit)
1. **`aGoldenReaction.exe`** dosyasını [en son sürümden](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) indirin.
2. Çalıştırın. Kurulum gerektirmez.
3. Dosya kod imzalı değil (her yıl para tutuyor), bu yüzden Windows *"Windows bilgisayarınızı korudu"* uyarısı verebilir*: **Daha fazla bilgi → Yine de çalıştır**'a tıklayın. Dosyanın gerçekten bu koddan oluşturulduğundan emin olmak için [kendiniz kontrol edin](#checking-it-yourself).

### Linux (64-bit)
1. **`aGoldenReaction.AppImage`** dosyasını [en son sürümden](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) indirin.
2. Çalıştırma izni verin: sağ tıklayın → Özellikler → *Dosyayı program olarak çalıştırmaya izin ver*, veya `chmod +x aGoldenReaction.AppImage`.
3. Açın. Kurulum gerektirmez, yönetici hakları gerekmez. Açılmazsa, nedeni görmek için bir terminalden başlatın; bazı sistemler AppImage'ler için FUSE 2'ye ihtiyaç duyar (Ubuntu 24.04 veya daha yeni: `sudo apt install libfuse2t64`).

Henüz Android sürümü yok. Veya [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) listelediğinde oradan kurun.

.exe ve AppImage, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı şeyler kendi klasöründedir (bkz. [Nereye kaydeder](#where-it-keeps-things)), asla yanında değil.

## Neleri Saklar

- **Windows:** Uygulamanın sakladığı her şey, kendi Windows hesabınızdaki tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (ayarları, Favoriler, Claude'un saklanan cevapları, siz eklediyseniz anahtarlarınız; aramalarınızı yalnızca etkinleştirirseniz), `Files` (kaydettiklerinizi, başka bir klasör seçmediğiniz sürece) ve uygulama bir yardımcı programa ihtiyaç duyarsa `bin` (her başlatmada SHA-256 ile kontrol edilir; hiçbir şey geçici bir klasörden çalıştırılmaz). Yalnızca hesabınız bu klasörü açabilir, böylece paylaşımlı bir bilgisayardaki her hesabın kendi klasörü olur.
- **Linux:** Aynı şekilde, `~/aGolden/aGoldenReaction` içinde.
- **.exe (veya AppImage) herhangi bir klasörde bulunabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey bulunduğu yere bağlı değildir. Kendiliğinden hareket etmez.
- **Önceki bir sürümden geçiş:** Ayarları bir kez `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`) konumundan buraya taşır; eski klasör yalnızca kopyalama kontrol edildikten sonra kaldırılır. Önceki bir sürümün hala dosya içerdiği bir dosya klasörü kullanılıyorsa kullanılmaya devam eder (hiçbir şey kendiliğinden hareket etmez).
- **Anahtarlarınız (Claude, Klipy ve GIPHY anahtarlarınız) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtar halkasında (anahtar halkası yoksa: yalnızca uygulama çalışırken, böylece bir sonraki sefer tekrar girersiniz). Önceki bir sürümde düz metin olarak saklanan anahtarlar, ilk okunduğunda şifrelenir.

**Settings → Değiştir…** başka bir klasör seçer; **Varsayılanı Kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilmiş olanları taşımak isteyip istemediğinizi sorar: seçtiğiniz bir klasörden hiçbir şey taşınmaz (yalnızca kendi Dosyalar klasöründen); klasördeki diğer her şey kalır ve kendi klasörü yoksa hiçbir şey sorulmaz. Settings → **Bu Uygulamanın Klasörü** → **Aç** uygulamanın kendisinin nerede olduğunu gösterir.

## Bilgisayarınızda Neleri Değiştiriyor

### Windows
| | |
|---|---|
| **Okur** | Ayarlarının dışındaki hiçbir şeye erişmez. |
| **aGoldenHub'dan Notlar** | Uygulama çalışırken, kendi `Settings` klasöründe iki küçük not dosyası ( `quit.txt` ve `raise.txt`) için saniyede yaklaşık iki kez kontrol yapar. `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından güncelleme, kaldırma veya uygulamayı kapatmadan önce bırakılır veya uygulamanın ikinci bir kopyası **Zorla Kapat** seçeneğini seçtiğinizde (açık olan kopya daha sonra normal şekilde kapanır). `raise.txt` ise, uygulamayı zaten açıkken aGoldenHub'dan tıkladığınızda (öne gelir) bırakılır. Uygulama notu siler ve ondan hiçbir şey okumaz; başlatıldığında da kalan bir notu siler. Hiçbir şey çevrimiçi gitmez. |
| **Yazar** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (ayarlar, Favoriler, eklediğiniz tuşlar, Claude'un saklanan cevapları; bu özelliği açarsanız aramalarınız) ve `C:\Users\<you>\aGolden\aGoldenReaction\Files` (veya seçtiğiniz klasör) içindeki kaydettikleriniz. Seçtiğiniz bir güncelleme yüklenirken: yeni `.exe` eski olanın yanına yerleştirilir ve yer değiştirir. |
| **Windows'ta Değişiklikler** | Yalnızca *Windows ile Başlat* özelliğini açarsanız: kullanıcı başlatma listesinde bir girdi (Görev Yöneticisi → Başlangıç Uygulamaları), kapattığınızda kaldırılır. |
| **Yönetici Hakları** | Asla istenmez. |

### Linux
| | |
|---|---|
| **Okur** | Sizin ayarlarınızın dışındaki hiçbir şeyi okumaz. |
| **Yazar** | `~/aGolden/aGoldenReaction/Settings` (ayarlar, Favoriler, eklediğiniz tuşlar, Claude'un saklanan cevapları; yalnızca açarsanız aramalarınız) ve `~/aGolden/aGoldenReaction/Files` (veya seçtiğiniz klasör) içindeki kaydettiklerinizi. Bir güncelleme seçtiğinizde: yeni `.AppImage` çalıştırmakta olduğunuzun yanına indirilir ve onun üzerine yeniden adlandırılır. |
| **Sisteminizde yaptığı değişiklikler** | Yalnızca *Oturum açtığımda başlat* seçeneğini açarsanız: `~/.config/autostart` içindeki bir dosya, kapatıldığında kaldırılır. |
| **Yönetici hakları** | Asla istenmez. |

## İnternet Üzerinden Ne Gönderir

**Kendi başına:** hiçbir şey. Açıldığında internetten hiçbir şey yüklenmez (yazım denetleyicisi kapalıdır). Sadece *Güncellemeleri Kontrol Et* düğmesine bastığınızda veya uygulamayı açtığınızda *Uygulama açıldığında güncellemeleri kontrol et* seçeneğini etkinleştirdiğinizde güncelleme kontrolü yapar. Kendiliğinden kurulmaz: *Güncelle* düğmesine basarsınız, ancak *Güncellemeleri Kontrol Et'e bastığımda hemen kur* seçeneğini etkinleştirirseniz (o zaman başlattığınız bir kontrol bulduğu şeyi kurar).

Geri kalan her şey sadece bir özelliği kullandığınızda gerçekleşir:

- **Bir arama** (sadece bir arama başlattığınızda): **kelimeleriniz** etkinleştirdiğiniz kaynaklara gider: `tenor.com` (arama sayfası), `www.bing.com` (Bing Görseller), `www.reddit.com`, `api.klipy.com` (Klipy anahtarınızla), `api.giphy.com` (GIPHY anahtarınızla). Onların yanıtladığı GIF'ler ve resimler geldikleri yerden yüklenir. Bu siteler, herhangi bir aramada olduğu gibi IP adresinizi görür. Reddit'e yapılan istekler aGoldenReaction'dan geldiğini belirtir; diğerleri normal bir tarayıcı adı kullanır.
- **Claude (isteğe bağlı, kapalı):** sadece etkinleştirir ve anahtarınızı eklerseniz: kelimeleriniz ve en fazla 40 adaydan oluşan küçük, hareketsiz kareler `api.anthropic.com` adresine gider.
- **Discord için Kopyala / Kaydet:** o GIF'i veya resmi geldikleri yerden indirir.
- **Güncelleme kontrolleri:** `github.com`: bu deponun "en son sürüm" adresinin işaret ettiği yer (yani en son sürüm) ve *Güncelle* düğmesine bastığınızda dosyanın düz indirme bağlantısı. GitHub, ikisini de saatlik sınıra dahil etmez; eğer hiç "çok fazla" derse, uygulama size tekrar denemek için zamanı bildirir.
- **Sayfayı aç:** sadece tıkladığınızda tarayıcınızda açar.

- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart diğer herkese açık aGolden uygulamalarından birini gösterir ve
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısını içerir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalıdır) bunların arasında geçen bir çubuk ekler. Her ikisi de
  düz bağlantıdır: hiçbir şey yüklenmez veya gönderilmez, ta ki birine tıklayana kadar.

Bu, kodda bulunan adreslerin tam listesidir. Hesap, reklam, analiz veya günlük sunucusu yoktur. Eklerseniz bir Claude API anahtarı cihazınızda kalır ve yalnızca `api.anthropic.com` adresine gider (her arama kendi Claude Konsol hesabınızda biraz maliyete neden olur).

## Açılır Pencereler ve Komut Penceresi

Her soru ve mesaj, uygulamanın kendi görünümünde kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere önce bunun ne yapacağını belirtir: bir güncelleme yüklenirken (**v…'ye Güncelle**, **Zorla Güncelle** veya **Güncellemeleri Kontrol Et'e bastığımda Hemen Yükle**: Windows'un kendi komut istemi, uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendisini kapatır) ve Tehlike Bölgesi'ndeki **Uygulamayı Sıfırla** / **Kaldır** seçeneklerinde (işlemi uygulama kapandıktan sonra tamamlar).

**Zorla Kapat** (zaten açık bir tane varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmasına izin vermiyorsa, bir açılır pencere bunu söyler ve önce sorar. Yalnızca **Evet**'e bastıktan sonra uygulama bir kez Windows PowerShell'i penceresiz başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış Yap…?** sorusu (**Çıkış Yapmadan Önce Sor** açık olduğunda gösterilir) bir **Tekrar Sorma** kutusuna sahiptir: işaretlemek ve **Çıkış Yap**'a basmak **Çıkış Yapmadan Önce Sor**'u kapatır ve Ayarlar tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike Bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendi Başınıza Kontrol Etme

- **Kod:** uygulamanın çalıştığı her şey bu depoda (`desktop/` ve `web/`) bulunuyor.
- **GitHub Tarafından Oluşturuldu:** her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde (Windows ve Linux) GitHub Actions tarafından oluşturuluyor; hiçbir şey manuel olarak yüklenmiyor. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı Onaylar:** GitHub, her dosyayı oluşturan derlemenin kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasını (yaklaşık 70 antivirüs motoru) içeren bağlantıları sağlar.
- **Günlük sunucusu yok:** Uygulama, günlük veya rapor göndermek için bir adrese sahip değildir.
- **Kendiniz oluşturun:** Depoyu çatallayın ve *Uygulamaları oluştur* iş akışını çalıştırın veya PC'nizde (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Uygulamayı Sıfırla** ve **Kaldır** geri alınamaz: Favorilerinizi, anahtarlarınızı ve hatırladığınız aramalarınızı, ayarlarıyla birlikte silerler. **Kaydettiğiniz dosyalar kalır** aşağıda işaret kutusunu işaretlemediğiniz sürece.

**Uygulamadan:** Ayarlar → **Tehlike Bölgesi** (koyu kırmızı, açılana kadar katlanmış). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve nelerin gideceğini, nelerin kalacağını tam olarak gösterir; Evet demediğiniz sürece hiçbir şey olmaz.

- **Uygulamayı Sıfırla** `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır** `Settings` ve `bin` klasörlerini, kısayollarınızı ve Windows ile birlikte başlatmayı (Linux: oturum açmada) kaldırır, ardından size
  .exe dosyasının nerede olduğunu söyler (o da yalnızca uygulamanın klasörü içinde oturuyorsa silinir; aksi takdirde kendiniz silin).
  **Kaydettiğiniz dosyalar kalır**, **Ayrıca kaydedilmiş dosyalarımı sil (N dosya, X MB)** (başlangıçta işaretli değil) kutusunu işaretlemediğiniz sürece. Siz seçtiğiniz bir klasör her zaman kalır. Uygulamanın klasörü yalnızca içinde hiçbir şey kalmadığında gider.

**Elle:**

**Windows:** Kapatın (görev çubuğundan da) ve nereye koyduysanız `aGoldenReaction.exe` dosyasını silin, ardından `C:\Users\<you>\aGolden\aGoldenReaction`
(içindeki `Files` klasörü kaydettiklerinizi tutar: istiyorsanız saklayın). *Windows ile birlikte başlatmayı* etkinleştirdiyseniz, önce kapatın.

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenReaction.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenReaction`. *Oturum açtığımda başlatmayı* etkinleştirdiyseniz,
önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar zincirinizde saklanan bir anahtar, masaüstünüzün anahtar zinciri uygulamasıyla silene kadar orada kalır.

## Notlar

- Windows 10 / 11 (64-bit) ve Linux (64-bit). Henüz Android sürümü yok.
- Kaynakların kendi kullanım koşulları vardır; uygulama normal arama sayfalarını (veya kendi anahtarınızla API'sini) açar, tıpkı sizin yapacağınız gibi. Sayfalarını değiştiren bir site, uygulama güncellenene kadar o kaynağı durdurabilir.
- Ekleğiniz anahtarlar (Claude, Klipy, GIPHY) cihazınızda kalır ve yalnızca kendi hizmetlerine gider.
- Bir hobi projesi, herhangi bir garanti olmaksızın, olduğu gibi sağlanmıştır.
- Bir hata buldunuz mu? [Yeni bir sorun açın](../../issues/new/choose) (kişisel bilgilerinizi dışarıda bırakın). Bir güvenlik sorunu mu? [SECURITY.md](.github/SECURITY.md) bölümüne bakın.

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) bölümüne bakın. Her sürüm ayrıca önceki sürüme göre değişen dosyaları, satır satır karşılaştırma bağlantısıyla birlikte listeler.

## Lisans

[MIT](LICENSE).

## Hakkında

Reaksiyon GIF'lerini ve resimlerini hızlıca bulun, favorilerinizi saklayın ve Discord'a yapıştırın. Windows ve Linux. Hesap yok, izleme yok.
