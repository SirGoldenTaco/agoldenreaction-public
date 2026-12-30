<!-- source-sha256: e01f593555efa70216db6aa6373e553fa21e491f1f78362b258aa57b539646df -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenReaction" width="100%"></p>

# aGoldenReaction

Doğru tepki GIF'ini veya resmini hızlıca Bul, favorilerini sakla ve Discord'a yapıştır. Windows ve Linux için.

Ücretsiz ve açık kaynak. İndirmeler, bu depodaki kodlardan GitHub tarafından derlenir ve bunu kendiniz kontrol edebilirsiniz (bkz. [Kendiniz kontrol edin](#checking-it-yourself)).

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. İngilizce dışındaki tüm diller yerel bir yapay zeka modeliyle çevrilmiş ve ardından
kontrol edilmiştir: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler memnuniyetle karşılanır (bir sorun açın).

Uygulama, cihazınızın diline sahipse o dilde, yoksa İngilizce olarak açılır. **Ayarlar → Dil** seçeneği bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusu ve her dil kendi adıyla yazılmış. Tüm metinler uygulamanın kendisindedir (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Bul"></a><br><b>Bul</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Ayarlar (her şey kapalı)"></a><br><b>Ayarlar (her şey kapalı)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu kodla oluşturulan uygulamanın kendi arayüzüdür (isminin yanındaki küçük *Web* etiketi, görüntülerin alındığı önizleme modudur). Arama sonuçlarının ekran görüntüsü bilinçli olarak eklenmemiştir: çünkü diğer insanların fotoğraflarını gösterirlerdi.</sub>

## İlk açılış

İlk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç kurulumu** ayarları üzerinden ilerler: üzerinde ileri geri atlayabileceğiniz bir adım yolu, her adımın ayarları büyük kartlar halinde, yaptığınız değişiklikler ve yanlarında **Geri al**, ayrıca her zaman görünen Geri ve İleri. Bir şeyi değiştirmediğiniz sürece hiçbir şey değişmez; **Başlangıç kurulumunu atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç kurulumu → **Başlangıç kurulumunu tekrar çalıştır** onu tekrar gösterir. **Başka bir aGolden uygulamasından ayarları getir** (ilk başta kapalı, yalnızca bu bilgisayardaki başka bir aGolden uygulaması görünümünü kaydettiğinde gösterilir) o uygulamanın temasını, dilini, aGoldenHub çubuğunu ve Pencere anahtarlarını kopyalar; hiçbir şey bilgisayardan dışarı çıkmaz. **Çıkıştan önce sor** (Ayarlar, kapalı) X ve Çıkış'a önce sormayı sağlar.

Aramak için en az bir kaynağı (**Ayarlar → Kaynaklar**) ve **İnternet**'i (**Ayarlar → AI/İnternet**) açın: ikisi de ilk başta kapalıdır.

## Ne yapar

- **Kendi cümlelerinizle arama** ("surprised pikachu", "me when the build finally passes"), GIF'ler, resimler veya her ikisi için.
- **Seçtiğiniz kaynaklar:** **Tenor**, **web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) ve kendi ücretsiz anahtarınızla **Klipy** veya **GIPHY**. **Hiçbiri başlangıçta açık değil**: bunları *Ayarlar → Kaynaklar* bölümünden seçin.
- **Klasörüm (isteğe bağlı, kapalı):** Kendi tepki resimleriniz ve GIF'leriniz için bir klasör (Ayarlar → Kaynaklar, üç seviye derinlikte). Dosya adı aradığınız kelimelerle eşleşenler *Klasörümden* altında görünür. İçindeki hiçbir şey değiştirilmez veya herhangi bir yere gönderilmez.
- **Güvenli arama:** Yetişkin sonuçları, *Yetişkin sonuçlarını göster* seçeneğini (kapalı) açmadığınız sürece dışarıda tutulur.
- **İnternet (Ayarlar → AI/İnternet, başlangıçta kapalı):** Kapalıyken, güncelleme kontrolleri hariç (onların kendi anahtarları var) uygulamadaki hiçbir şey çevrimiçi değildir, bu nedenle bir arama için açık olması gerekir. Önce kapatmak, neyin durduğunu gösterir.
- **✦ Yapay zeka araması (isteğe bağlı, yapay zeka başlangıçta Kapalı):** **Ayarlar → AI/İnternet → Kim yanıtlıyor ✨** bölümünde **Claude** (kendi anahtarınız), **OpenRouter** (kendi anahtarınız), **Diğer hizmet** (yazdığınız bir OpenAI uyumlu adres ve anahtar) veya **Bu bilgisayarda (Ollama)** (hiçbir şey bilgisayarınızdan çıkmaz) seçin, ardından **✦ Yapay zeka araması** seçeneğini açın. Yapay zeka, tarif ettiğinizi doğru aramalara ve meme adlarına dönüştürür, ardından adaylara bakar ve gerçek eşleşmeleri birkaç kelimeyle nedenini belirterek en üste koyar. Ücretli bir hizmet kullanıyorsanız, arama başına o hizmete ödeme yaparsınız. Birden fazlaı işaretlenebilir: o zaman her arama hangisinin yanıt vereceğini sorar. Yanıtları bu cihazda bir hafta saklanır, böylece aynı arama tekrar yapıldığında hiçbir şey ödemez (*Yapay zekanın saklanan yanıtlarını unut* onları temizler). Yapay zeka Kapalıyken, ✦ düğmesi görünmez ve hiçbir zaman yapay zekaya hiçbir şey gönderilmez.
- **Birini açmak**, onu sonuçların yanında düğmeleriyle birlikte gösterir: ← → önceki veya sonrakine gider, Enter onu Discord için kopyalar ve resmi doğrudan Discord'a sürükleyebilirsiniz. **Buna benzer** adından arama yapar. **Hızlı ruh halleri** (Ayarlar → Ara, kapalı) arama kutusunun altına tek dokunuşluk aramalar ekler (Yes, No, Laugh, Shocked…).
- **Sonra:** **Discord için kopyala** dosyanın kendisini panoya koyar (Discord'da Ctrl+V ile yüklenir, hâlâ animasyonlu; Linux'ta bunun için `wl-clipboard` veya `xclip` gerekir, yoksa bağlantısı kopyalanır ve uygulama bunu belirtir). **Kaydet**, **Favoriler**de (✕ birini kaldırır) tutun veya **Bağlantıyı kopyala**.
- **Discord'un yükleme sınırı** (Ayarlar → Discord: 10, 50 veya 500 MB, başlangıçta 10): Açık bir GIF'in sığıp sığmadığını söyler, **Discord'a sığar** bilinen çok ağır olanları dışarıda bırakır ve **Discord için küçült** (kapalı) sitenin sunduğu daha hafif kopyayı kopyalar (Tenor, Klipy ve GIPHY'de bir tane var) veya yoksa bağlantıyı. Uygulama GIF'leri yeniden kodlamaz.
- **Favoriler raflar olarak:** Oluşturduğunuz her koleksiyon için bir tane, etiketlerle ve adlar, etiketler ve koleksiyonlar arasında arama. **Kullandığım favorileri say** (Ayarlar → Favoriler, kapalı) En çok kullanılan ve Son kullanılan raflarını ekler; bu sayım yalnızca bu cihazda yapılır (*Sayıları unut* onları temizler).
- **Aramalarımı hatırla (isteğe bağlı, kapalı):** Son aramalarınız arama kutusunun altında, yalnızca bu cihazda (✕ birini unutur, Tümünü temizle hepsini unutur). Kapalı: Bir aramadan sonra hiçbir şey saklanmaz. Kapatmak, saklananların unutulup unutulmayacağını sorar.
- **Sonuçlarda GIF'leri oynat (isteğe bağlı, kapalı):** Kapalıyken, sonuçlar birine işaret edene kadar hâlâ resimlerdir (daha az veri). Yüklenemeyen bir GIF veya resim *Yüklenemedi* der.
- **Güncellemeler:** *Güncellemeleri kontrol et* (üstteki düğme) her adımı içeren bir ekran açar; şu an ne olduğu üstte kalır. *Uygulama açıldığında güncellemeleri kontrol et*, *Güncellemeleri kontrol et'e bastığımda hemen yükle* ve *Güncelleme ekranını kendiliğinden kapat* (Ayarlar → Güncellemeler) isteğe bağlıdır (kapalı). Kesilen, bir program olmayan veya dolu bir diske sığmayan bir güncelleme indirmesi reddedilir ve nedenini söyler.
- **Yedekleme (isteğe bağlı, kapalı):** Ayarlar'ın yanındaki kayıt simgesi. Uygulamanın ayarlarının bir kopyası (anahtarlarınız yalnızca şifreyle kilitli bir kopyada) seçtiğiniz yerlere gider: **bir klasör** (OneDrive, Google Drive veya Dropbox klasörleri de çalışır), **bir USB anahtar** (takıldığında kopyalanır) veya **WebDAV / Nextcloud** (yalnızca İnternet açıkken), her değişiklikte, günde bir kez veya yalnızca siz bastığınızda. **Şifreyle kilitle** kopyayı şifreler (AES-256-GCM, anahtar şifrenizden scrypt ile); **Karşılaştır** bir kopyanın neyi değiştireceğini gösterir ve **Geri getir** onu geri yükler. Kopyalar `C:\Users\<you>\aGolden\aGoldenReaction\Backups` (Linux `~/aGolden/aGoldenReaction/Backups`) ve seçtiğiniz yerlerde saklanır.
- **Kayıtlar:** Uygulama, kendi hatalarının kısa bir listesini yalnızca bu bilgisayarda tutar (`Settings\logs\errors.txt`, en fazla 512 KB, bir eski dosya saklanır; Sıfırla onu boşaltır). Hiçbir şey gönderilmez. **Kayıtlarımı dışa aktar** (Ayarlar → Kayıtlar) kişisel ayrıntılar (kullanıcı adınız, bu bilgisayarın adı, ana dizininiz, e-posta ve internet adresleri, anahtarlar) önce çıkarılarak bir kopya kaydeder ve kaydetmeden önce gösterir.
- **Görünümünüz:** Diğer aGolden uygulamalarıyla aynı görünüm: sekmeler üst satırdaki birleşik düğmelerin tek bir satırı, Ayarlar sağda. Geniş bir pencerede Ayarlar bir tahtadır: her grup 2 veya 3 sütunda bir kart, üstte bir arama (yakın eşleşmeleri de bulur), altta Güncellemeler ve Tehlike bölgesi. **Uygulamanın yeri** .exe'yi (AppImage) **Göster** ve **Taşı…** ile gösterir (Windows ile başlat ve kısayollar onu takip eder). Açık, Koyu ve AMOLED temaları, metin boyutu, hareket (başta kapalı), tepsisi seçenekleri ve *Windows ile başlat* (Linux: *Giriş yaptığımda başlat*), hepsi kapalı. Linux'ta tepsi simgesi AppIndicator desteğine ihtiyaç duyar (GNOME'da bir eklenti).
- **Büyük metin ve dar pencereler:** Metin boyutu pencerenin gerçek yakınlaştırmadır; üst satır tek satırda kalır (uygulamanın kendi şeyleri önce kısalır, ardından Güncellemeleri kontrol et ve Ayarlar simgeler olur) ve açılır pencereler, mesajlar ve Ayarlar pencere içinde kalır.
- **Dokunmatik ekranlar:** Sekmeler arasında geçiş yapmak için sola veya sağa kaydırın.

**Her şey kapalı başlar.** Ayarlar'daki her kaynak ve her anahtar, uygulamayı ilk açtığınızda kapalıdır; **İnternet** kapalı başlar, **Kim yanıtlar ✨** **Kapalı** konumunda başlar ve İnternet'i açıp bir arama başlatana ya da *Güncelleme kontrol et*'e basana kadar uygulama çevrimiçi olmaz. Tema, siz bir seçim yapana kadar cihazınızın açık / koyu ayarını takip eder.

## İndir ve çalıştır

### Windows 10 / 11 (64-bit)
1. [En son sürüm](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) adresinden **`aGoldenReaction.exe`** dosyasını indirin.
2. Çalıştırın. Kurulacak bir şey yok.
3. Dosya kod imzalı değil (bunun için her yıl para ödeniyor), bu nedenle Windows *"Windows bilgisayarınızı korudu"* diyebilir: **Daha fazla bilgi → Yine de çalıştır** seçeneğine tıklayın. Dosyanın gerçekten bu koddan derlendiğinden emin olmak için [Kendiniz kontrol edin](#checking-it-yourself) bölümüne bakın.

### Linux (64-bit)
> **Linux dosyası şimdilik kaldırıldı.** 1.11 sürümünün dosyası, yaklaşık 70 virüs tarayıcısından biri işaretlediği için 22 Aralık 2026'da kaldırıldı. Yanlış alarm gibi görünüyor, ancak nedeni bulunup düzeltilene kadar geri konmayacak. Dosya geri geldiğinde aşağıdaki adımlar yeniden çalışacak. [Ayrıntılar](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/tag/v1.11).

1. [En son sürüm](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) sayfasından **`aGoldenReaction.AppImage`** dosyasını indirin.
2. Çalıştırılabilir hale getirin: sağ tıklayın → Özellikler → *Dosyayı program olarak çalıştırmaya izin ver*, ya da `chmod +x aGoldenReaction.AppImage` komutunu çalıştırın.
3. Dosyayı açın. Kurulum gerektirmez, yönetici yetkisi istemez. Açmazsa, nedenini görmek için terminalden başlatın; bazı sistemlerde AppImage dosyaları için FUSE 2 gereklidir (Ubuntu 24.04 veya daha yeni: `sudo apt install libfuse2t64`).

Henüz bir Android sürümü yok. Ya da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) sayfasına eklendiğinde oradan yükleyebilirsiniz.

.exe ve AppImage dosyaları, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı veriler kendi klasöründedir (bkz. [Verileri nerede saklar](#where-it-keeps-things)), asla yanındaki klasörde değil.

## Verilerini nerede tutar

- **Windows:** uygulamanın tuttuğu her şey, kendi Windows hesabınızın tek bir klasöründe bulunur: `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (ayarları, Favoriler, yapay zekanın sakladığı yanıtlar, eklerseniz anahtarlarınız, şifrelenmiş olarak ve kendi hatalarını içeren `logs`; o özelliği açarsanız yalnızca aramalarınız), `Files` (başka bir klasör seçmedikçe kaydettiğiniz dosyalar), `Backups` (yalnızca Yedeklemeyi açarsanız) ve uygulama yardımcı bir programa ihtiyaç duyarsa `bin` (her başlatmadan önce SHA-256 ile kontrol edilir; geçici bir klasörden hiçbir şey çalıştırılmaz). Bunu yalnızca kendi hesabınız açabilir, bu yüzden paylaşılan bir PC'deki her hesabın kendine ait olanı vardır.
- **Linux:** aynı şey, `~/aGolden/aGoldenReaction` içinde.
- **.exe (veya AppImage) herhangi bir klasörde durabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey nerede olduğuyla ilgili değildir. Kendi kendine asla taşınmaz.
- **Daha önceki bir sürümden geliyorsanız:** ayarları bir kez `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`) buraya taşınır;
  eski klasör, kopya kontrol edildikten sonra kaldırılır. Daha önceki bir sürümün kullandığı ve hâlâ dosyalar içeren bir dosya klasörü kullanılmaya devam eder (hiçbir şey kendi kendine taşınmaz). Daha önceki bir sürümden gelen bir Claude anahtarı devralınmaz: Ayarlar → AI/Internet içinde tekrar ekleyin.
- **Anahtarlar ve şifreler (yapay zeka anahtarlarınız, Klipy ve GIPHY anahtarlarınız ve WebDAV ile Yedekleme şifreleriniz) şifrelenerek saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtarlığında (anahtarlık yoksa: yalnızca uygulama çalışırken, bu yüzden bir sonraki seferde tekrar girmeniz gerekir).
  Daha önceki bir sürümün düz metin olarak tuttuğu bir anahtar, ilk okunduğunda şifrelenir.
- **Yapay zeka Kapalı olarak başlar ve İnternet kapalı başlar.** Ayarlar → AI/Internet içinde bir yapay zeka seçene kadar, uygulamanın hiçbir yerinde ✦ düğmesi görünmez ve hiçbir şey asla bir yapay zekaya gönderilmez.

**Ayarlar → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilenlerin taşınıp taşınmayacağını sorar: seçtiğiniz bir klasörden hiçbir şey taşınmaz (yalnızca kendi Files klasöründen); o klasördeki diğer her şey kalır ve eğer kendine ait bir şey yoksa, hiçbir şey sorulmaz. Ayarlar → **Bu uygulamanın klasörü** → **Aç**, her şeyi sakladığı klasörü gösterir ve **Uygulamanın yeri** → **Göster**, .exe'yi (AppImage) kendisi gösterir. **Taşı…**, sorduktan sonra .exe'yi (AppImage) seçtiğiniz bir klasöre koyar: Windows ile Başlat ve ona kısayollarınız onu takip eder, uygulama oradan yeniden başlar ve eski kopya silinir. Başka hiçbir şey taşınmaz.

## Bilgisayarınızda nelere dokunur

### Windows
| | |
|---|---|
| **Reads** | Kendi ayarları. **My folder**, yalnızca bir tane seçerseniz: içindeki resimlerin ve GIF'lerin adları ve boyutları (üç seviye derinlikte) ve adları kelimelerinizle eşleşenler, bunları göstermek için. İçindeki hiçbir şey değiştirilmez. **start setup**, `C:\Users\<you>\aGolden` içindeki diğer aGolden uygulamalarının kaydedilmiş görünümünü (`Settings\look.json`: tema, dil, aGoldenHub çubuğu, Window anahtarları) arar ve **Bring settings from another aGolden app** sunmak için; onlarınkilerden başka hiçbir şey okunmaz. |
| **Notes from aGoldenHub** | Uygulama çalışırken, kendi `Settings` klasöründe iki küçük not dosyasını saniyede yaklaşık iki kez arar: [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)'ın uygulamayı güncellemesinden, kaldırmasından veya kapatmasından önce bıraktığı `quit.txt` veya **Force close** seçtiğinizde bu uygulamanın ikinci bir kopyası tarafından bırakılan (açık kopya o zaman normal yoldan çıkar) ve aGoldenHub'ın orada zaten açıkken uygulamaya tıkladığınızda bıraktığı `raise.txt` (öne gelir). Uygulama notu siler ve içinden hiçbir şey okumaz; başlarken kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (ayarlar, Favorites, eklerseniz anahtarlarınız, yapay zekanın sakladığı yanıtları, `logs` içindeki hata günlüğü ve başka bir aGolden uygulamasının başlangıç kurulumu için tema, dil, aGoldenHub çubuğu ve Window anahtarlarını içeren `look.json`; o özelliği açarsanız yalnızca aramalarınız) ve `C:\Users\<you>\aGolden\aGoldenReaction\Files` (veya seçtiğiniz klasör) içinde kaydettikleriniz. Yedekleme, yalnızca açarsanız: `Backups` içindeki kopyaları ve seçtiğiniz yerlerdeki kopyalar. **Discord için kopyala** ve birini dışarı sürüklemek için: o dosyanın kopyası geçici klasörünüzde (`%TEMP%\aGoldenReaction`), iki gün sonra kaldırılır. Seçtiğiniz bir güncelleme kurulurken: yeni `.exe` eski olanın yanına, yerinde değiştirilir. |
| **Changes to Windows** | Yalnızca *Start with Windows*'u açarsanız: kullanıcı başlangıç listenizde bir giriş (Görev Yöneticisi → Başlangıç uygulamaları), kapattığınızda kaldırılır. Yalnızca **Move…** (Uygulamanın yeri) düğmesine basarsanız: .exe'ye kısayollarınız (Masaüstü, Başlat menüsü, görev çubuğu) yeni yere yönlendirilir. |
| **Administrator rights** | Asla istenmez. |

### Linux
| | |
|---|---|
| **Reads** | Kendi ayarları. **My folder**, yalnızca bir tane seçerseniz (Windows'taki gibi). **start setup**, diğer aGolden uygulamalarının `~/aGolden` içindeki kayıtlı görünümünü (`Settings/look.json`) arar ve **Bring settings from another aGolden app** seçeneğini sunmak için kullanılır; onlarınkilerden başka hiçbir şey okunmaz. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (ayarlar, Favoriler, eklerseniz anahtarlarınız, yapay zekânın sakladığı yanıtları, `logs` içindeki hata günlüğü ve `look.json`; aramalarınız yalnızca bunu açarsanız) ve `~/aGolden/aGoldenReaction/Files` içinde (veya seçtiğiniz klasörde) kaydettikleriniz. Yedekleme, yalnızca bunu açarsanız: `Backups` içindeki ve seçtiğiniz konumlardaki kopyaları. **Discord için kopyala** ve bir dosyayı dışarı sürükleyip bırakma için: o dosyanın geçici klasördeki (`/tmp/aGoldenReaction` çoğu sistemde) kopyası, iki gün sonra silinir. Seçtiğiniz bir güncelleme kurulurken: yeni `.AppImage`, çalıştırdığınızın yanına indirilir ve üzerine yeniden adlandırılır. |
| **Changes to your system** | Yalnızca *Start when I sign in* seçeneğini açarsanız: `~/.config/autostart` içinde bir dosya, kapatınca silinir (**Move…** onu yeni konuma yönlendirir). |
| **Administrator rights** | Hiçbir zaman istenmez. |

## İnternet üzerinden ne gönderir

**Kendi başına:** hiçbir şey. Açıldığında internetten hiçbir şey yüklenmez (yazım denetimi kapalıdır). Sadece *Güncellemeleri kontrol et* düğmesine bastığınızda veya *Uygulama açıldığında güncellemeleri kontrol et* seçeneğini açtıysanız her açılışta güncellemeleri kontrol eder. Kendi kendine asla kurulum yapmaz: *Güncellemeleri kontrol et'e bastığımda hemen yükle* seçeneğini açmadığınız sürece (o zaman başlattığınız bir kontrol, bulduğunu yükler) Güncelle düğmesine siz basarsınız.

**İnternet** (Ayarlar → Yapay Zeka/İnternet) başlangıçta kapalıdır: kapalıyken aşağıdakilerin hiçbiri çevrimiçi olmaz (kendi anahtarları olan güncelleme kontrolleri ve asla bilgisayarınızdan çıkmayan bir yapay zeka **Bu Bilgisayarda (Ollama)** hariç). Diğer her şey, İnternet açıkken ve özelliği kullandığınızda gerçekleşir:

- **Bir arama** (sadece siz başlattığınızda): **sizin kelimeleriniz**, açtığınız kaynaklara gider: `tenor.com` (arama sayfası), `www.bing.com` (Bing Görseller), `www.reddit.com`, `api.klipy.com` (Klipy anahtarınızla), `api.giphy.com` (GIPHY anahtarınızla). Yanıt olarak verdikleri GIF'ler ve resimler, bulundukları yerden yüklenir. Bu siteler, herhangi bir aramada olduğu gibi IP adresinizi görür. Reddit'e yapılan istekler aGoldenReaction'dan geldiğini belirtir; diğerleri normal bir tarayıcı adı kullanır.
- **✦ Yapay zeka araması** (sadece Ayarlar → Yapay Zeka/İnternet'te bir yapay zeka seçtiyseniz, ki başlangıçta Kapalıdır, ve ✦ Yapay zeka araması'nı açtıysanız): kelimeleriniz ve en fazla 40 adayın küçük sabit kareleri, anahtarınızla seçtiğiniz yapay zekaya gider. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Diğer hizmet:** yazdığınız adres; **Bu Bilgisayarda (Ollama):** `127.0.0.1:11434`, ki asla bilgisayarınızdan çıkmaz. Birden fazla işaretliyse, her arama hangisinin yanıt vereceğini sorar.
- **Discord için kopyala / Kaydet / dışarı sürükleme:** o GIF'i veya resmi bulundukları yerden indirir (açılan bir tane, sürüklenebilmesi için açtıktan kısa bir süre sonra getirilir). **Discord için küçült** açıkken, sınırı aşan dosya, aynı siteden daha hafif kopyadır.
- **WebDAV / Nextcloud**, sadece WebDAV yeriyle Yedeklemeyi açtıysanız ve İnternet açıksa: yedek kopyası, yazdığınız adrese, verdiğiniz kullanıcı adı ve şifreyle.
- **Güncelleme kontrolleri:** `github.com`: bu repozituarın "en yeni sürüm" adresinin işaret ettiği yer (bu en yeni sürümdür) ve Güncelle'ye bastığınızda dosyanın düz indirme bağlantısı. GitHub, ikisinden hiçbirini saatlik sınırına saymaz; eğer bir gün "çok fazla" derse, uygulama tekrar denemek için zamanı size söyler.
- **Sayfayı aç:** sadece tıkladığınızda, tarayıcınızda açar.

- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer halka açık aGolden uygulamalarından birini, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısıyla birlikte gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (ilk olarak kapalı) bunlar arasında gezinmenizi sağlayan bir çubuk ekler. İkisi de
  düz bağlantılardır: birine tıklamadan hiçbir şey yüklenmez veya gönderilmez.

Bu, koddaki adreslerin tam listesidir. Hesap, reklam, analitik veya günlük sunucusu yoktur: hata günlüğü bilgisayarınızda kalır. Eklerseniz, bir yapay zeka anahtarı cihazınızda kalır ve yalnızca ait olduğu servise gider (ücretli bir anahtarla, her arama oradaki kendi hesabınızda küçük bir maliyet oluşturur).

## Açılır pencereler ve komut pencereleri

Her soru ve mesaj, kendi görünümünde, uygulamanın kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere, ne yaptığını belirterek bunu önceden söyler: bir güncelleme yüklenirken (**Update to v…**, **Force update** veya **Install right away when I press Check for updates**: Windows'un kendi komut istemcisi uygulamanın kapanmasını bekler, yeni sürümü eski .exe'nin yerine koyar, uygulamayı tekrar açar ve kendini kapatır) ve Tehlike bölgesindeki **Reset the app** / **Uninstall** için (işlem, uygulama kapandıktan sonra tamamlanır).

**Force close** (zaten bir kopya açıkken ikinci bir kopya açtığınızda önerilir): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu belirtir ve önce sorar. Yalnızca **Yes** seçildikten sonra uygulama, Windows PowerShell'i bir kez, pencere olmadan başlatır, Windows'tan yönetici izinleri ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **No**, her şeyi olduğu gibi bırakır.

**Internet**'i kapatmak veya yapay zekâyı **Off** olarak ayarlamak, bu uygulamada duran her şeyi içeren bir açılır pencereyi önce gösterir. **Move…** (Uygulamanın bulunduğu yer) nereden nereye taşındığını göstererek önce sorar.

**Quit …?** sorusu (**Ask before quitting** açıkken gösterilir) bir **Don't ask again** kutusu içerir: bu kutuyu işaretleyip **Quit** tuşuna basmak, **Ask before quitting** seçeneğini kapatır ve Ayarlar bunu tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz doğrulayın

- **Kod:** Uygulamanın çalıştırdığı her şey bu repoda (`desktop/` ve `web/`).
- **GitHub tarafından derlendi:** Her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)) GitHub Actions tarafından, GitHub'ın kendi makinelerinde (Windows ve Linux) oluşturulur; hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, hangi derlemenin her dosyayı oluşturduğunun kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 and VirusTotal:** her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasına bağlantı verir (yaklaşık 70 antivirüs motoru).
- **Günlük sunucusu yok:** uygulamanın, günlükleri veya raporları göndereceği bir adresi yoktur.
- **Kendiniz derleyin:** repoyu fork'layın ve *Build apps* iş akışını çalıştırın veya bilgisayarınızda (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Kaldırma

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** işlemleri geri alınamaz: Favorilerinizi, anahtarlarınızı ve hatırlanan aramalarınızı, ayarlarını ve hata günlüğünü siler. **Kaydettiğiniz dosyalar** aşağıdaki kutuyu işaretlememeniz durumunda kalır; Yedekleme'nin kopyaları da (`Backups` ve seçtiğiniz konumlar) kalır: silinmesini istiyorsanız kendiniz silin.

**Uygulamadan:** Ayarlar → **Tehlike bölgesi** (koyu kırmızı, açana kadar katlanmış durumda). Bir düğmeye 3 kez basın, ardından uygulama
bir kez daha sorar ve tam olarak neyin gideceğini ve neyin kalacağını gösterir; Evet demeniz durumunda hiçbir şey gerçekleşmez.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve tekrar açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile başlatma özelliğini (Linux: oturum açarken) kaldırır, ardından
  .exe dosyasının nerede olduğunu söyler (yalnızca uygulama klasörünün içindeyse silinir; aksi halde kendiniz silin).
  **Kaydettiğiniz dosyalar**, **Kaydettiğim dosyaları da sil (N dosya, X MB)** kutusunu işaretlememeniz durumunda kalır (başlangıçta işaretli değildir). Kendi
  seçtiğiniz bir klasör her zaman kalır. Uygulama klasörü yalnızca içinde hiçbir şey kalmamışsa gider.

**Manuel olarak:**

**Windows:** Kapatın (görev çubuğundan da) ve `aGoldenReaction.exe` dosyasını nereye koyduysanız oradan silin, ardından `C:\Users\<you>\aGolden\aGoldenReaction`
klasörünü silin (`Files` klasörü kaydettiğiniz içerikleri barındırır: istiyorsanız saklayın). *Windows ile başlat* özelliğini açtıysanız, önce kapatın.

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenReaction.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenReaction` klasörünü silin. *Oturum açtığımda başlat*
özelliğini açtıysanız, önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar halkanızda tutulan bir anahtar, masaüstü
anahtar halkası uygulamanızla kaldırmadığınız sürece orada kalır.

## Notlar

- Windows 10 / 11 (64-bit) ve Linux (64-bit). Henüz Android sürümü yok.
- Kaynakların kendi kullanım koşulları vardır; uygulama, normal arama sayfalarını (veya kendi anahtarınızla API'lerini) sizin yapacağınız şekilde açar. Sayfalarını değiştiren bir site, uygulama güncellenene kadar o kaynağı durdurabilir.
- Eklediğiniz anahtarlar (yapay zeka anahtarlarınız, Klipy, GIPHY) cihazınızda kalır ve yalnızca kendi hizmetlerine gönderilir.
- Bir hobi projesidir, olduğu gibi sunulur, garanti verilmez.
- Bir hata mı buldunuz? [Bir sorun açın](../../issues/new/choose) (kişisel bilgileri içerisine dahil etmeyin). Bir güvenlik sorunu mu var? [SECURITY.md](.github/SECURITY.md) dosyasına bakın. Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Neler değişti

[CHANGELOG.md](CHANGELOG.md) dosyasına bakın. Her sürüm, bir önceki sürümden bu yana değiştirilen dosyaları satır satır karşılaştırma bağlantısıyla birlikte listeler.

## Lisans

[MIT](LICENSE).

## Hakkında

Tepki GIF'lerini ve resimlerini hızlıca Bul, favorileri sakla ve Discord'a yapıştır. Windows ve Linux. Hesap yok, izleme yok.
