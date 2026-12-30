// Formül sayfası (Türkçe): her temel denklemin adı, sembolleri ve ne zaman kullanılacağı.
// Her girdi: n (ad), f (KaTeX), w (semboller: [sembol, anlam]), u (ne zaman kullanılır / tuzaklar).
window.RT_FORMULAS = {

decay: [
  {n: 'Üstel bozunma', f: String.raw`A(t)=A_0\,e^{-\lambda t}=A_0\,e^{-0.693\,t/T_{1/2}}`,
   w: [[String.raw`A_0`, 'referans zamanındaki aktivite (Bq veya Ci)'], [String.raw`\lambda`, String.raw`bozunma sabiti, \(\lambda=\ln 2/T_{1/2}\)`], [String.raw`t`, String.raw`geçen süre, \(T_{1/2}\) ile aynı birimde`]],
   u: 'Tüm kaynak bozunma düzeltmelerinde kullanılır: Co-60 çıkışı, HDR Ir-192 kaynak şiddeti, kontrol kaynakları. Co-60 ayda yaklaşık %1.1, Ir-192 günde yaklaşık %1 azalır.'},
  {n: 'Aktivite ve çekirdek sayısı', f: String.raw`A=\lambda N`,
   w: [[String.raw`N`, 'bozunmamış çekirdek sayısı'], [String.raw`\lambda`, String.raw`\(A\) Bq cinsindeyse bozunma sabiti (s\(^{-1}\))`]],
   u: 'Aktiviteyi radyoaktif madde miktarına bağlar. Bq elde etmek için λ\'yı s⁻¹ cinsinden kullanın.'},
  {n: 'Ortalama ömür', f: String.raw`\tau=\frac{1}{\lambda}=1.44\,T_{1/2}`,
   w: [[String.raw`\tau`, 'bir çekirdeğin ortalama yaşam süresi'], [String.raw`T_{1/2}`, 'yarı ömür']],
   u: 'Kalıcı bir implant toplam dozunu, başlangıç doz hızı bir ortalama ömür boyunca sürmüş gibi verir.'},
  {n: 'Kız çekirdek aktivitesinin tepe zamanı', f: String.raw`t_{max}=\frac{\ln(\lambda_2/\lambda_1)}{\lambda_2-\lambda_1}`,
   w: [[String.raw`\lambda_1`, 'ana çekirdek bozunma sabiti'], [String.raw`\lambda_2`, 'kız çekirdek bozunma sabiti']],
   u: 'Bir jeneratörü sağmak için en iyi zaman; Mo-99 → Tc-99m için yaklaşık 23 saat. Kız çekirdek aktivitesi sıfırdan başladığında geçerlidir.'},
  {n: 'Geçici denge oranı', f: String.raw`\frac{A_2}{A_1}=\frac{\lambda_2}{\lambda_2-\lambda_1}\quad(\lambda_2>\lambda_1)`,
   w: [[String.raw`A_1,\,A_2`, 'ana ve kız çekirdek aktiviteleri']],
   u: 'Birkaç kız çekirdek yarı ömrü sonra ulaşılır. Ana çekirdek çok daha uzun ömürlüyse (λ₁ ≪ λ₂) oran 1\'e yaklaşır: seküler denge.'}
],

xray: [
  {n: 'En yüksek foton enerjisi', f: String.raw`E_{max}=e\,V_{peak}`,
   w: [[String.raw`e`, 'elektron yükü'], [String.raw`V_{peak}`, 'tepe tüp gerilimi (kVp)']],
   u: '100 kVp\'lik bir tüp 100 keV\'e kadar foton üretir. Spektrumun ortalama enerjisi bunun kabaca üçte biridir.'},
  {n: 'En kısa dalga boyu (Duane–Hunt)', f: String.raw`\lambda_{min}=\frac{hc}{eV_{peak}}=\frac{12.4}{V_{peak}\,[\text{kV}]}\ \text{Å}`,
   w: [[String.raw`h c`, String.raw`\(12.4\) keV·Å`]],
   u: 'Frenleme ışınımı spektrumunun kısa dalga boyu sınırı. Hedefe değil, yalnızca gerilime bağlıdır.'},
  {n: 'Işınımsal ve çarpışmalı kayıp oranı', f: String.raw`\frac{(dE/dx)_{rad}}{(dE/dx)_{col}}\approx\frac{Z\,E}{800}`,
   w: [[String.raw`Z`, 'hedefin atom numarası'], [String.raw`E`, 'elektron kinetik enerjisi (MeV)']],
   u: 'Tanısal tüplerin neden verimsiz olduğunu (100 keV\'de tungstende enerjinin %1\'inden azı x-ışınına dönüşür) ve neden yüksek Z\'li hedefler kullanıldığını açıklar.'}
],

linac: [
  {n: 'Monitör birimi tanımı', f: String.raw`1\,\text{MU} \equiv d_{max}\text{'ta } 1\,\text{cGy},\ 10\times10\,\text{cm}^2,\ \text{referans SSD veya SAD}`,
   w: [[String.raw`d_{max}`, 'maksimum doz derinliği'], [String.raw`\text{MU}`, 'monitör birimi; transmisyon iyon odası tarafından sayılır']],
   u: 'Kalibrasyon koşulu kliniğe göre değişir (SSD 100 cm veya SAD 100 cm). MU tablolarınızın hangisini varsaydığını her zaman kontrol edin.'},
  {n: 'Toplam elektron enerjisi', f: String.raw`E=\gamma\,m_ec^2,\qquad \gamma=\frac{1}{\sqrt{1-v^2/c^2}}`,
   w: [[String.raw`m_ec^2`, '0.511 MeV, elektronun durgun kütle enerjisi'], [String.raw`\gamma`, 'Lorentz faktörü']],
   u: '6 MeV\'lik bir elektron ışık hızının %99\'undan hızlı hareket eder; bu yüzden hızlandırıcı dalga kılavuzunda neredeyse hızlanmadan enerji kazanır.'}
],

interactions: [
  {n: 'Dar ışın zayıflaması', f: String.raw`I=I_0\,e^{-\mu x}`,
   w: [[String.raw`I_0`, 'gelen şiddet'], [String.raw`\mu`, String.raw`lineer zayıflama katsayısı (cm\(^{-1}\))`], [String.raw`x`, 'kalınlık (cm)']],
   u: 'Yalnızca saçılmanın dışlandığı dar, tek enerjili bir ışın için geçerlidir. Geniş ışınlar bir birikim faktörü gerektirir.'},
  {n: 'Yarı ve onda bir değer kalınlığı', f: String.raw`HVL=\frac{\ln 2}{\mu}=\frac{0.693}{\mu},\qquad TVL=\frac{\ln 10}{\mu}=3.32\,HVL`,
   w: [[String.raw`HVL`, 'şiddeti yarıya indiren kalınlık'], [String.raw`TVL`, 'şiddeti onda bire indiren kalınlık']],
   u: 'Çok enerjili ışınlarda ışın sertleştiği için ikinci HVL birinciden büyüktür.'},
  {n: 'Toplam zayıflama katsayısı', f: String.raw`\mu=\tau+\sigma_C+\kappa+\sigma_{coh}`,
   w: [[String.raw`\tau`, 'fotoelektrik'], [String.raw`\sigma_C`, 'Compton'], [String.raw`\kappa`, 'çift oluşumu'], [String.raw`\sigma_{coh}`, 'koherent (Rayleigh) saçılma']],
   u: 'Fotoelektrik düşük enerjide (∝ Z³/E³), Compton dokuda tedavi aralığı boyunca, çift oluşumu yaklaşık 10 MeV\'in üstünde (∝ Z) baskındır.'},
  {n: 'Compton saçılan foton enerjisi', f: String.raw`h\nu'=\frac{h\nu}{1+\alpha(1-\cos\theta)},\qquad \alpha=\frac{h\nu}{m_ec^2}`,
   w: [[String.raw`h\nu`, 'gelen foton enerjisi'], [String.raw`\theta`, 'foton saçılma açısı'], [String.raw`m_ec^2`, '0.511 MeV']],
   u: 'Gelen enerji ne olursa olsun, geri saçılan fotonlar (θ = 180°) 255 keV\'i, 90° saçılanlar 511 keV\'i asla aşmaz. Bu, sekonder zırhlama ihtiyacını belirler.'},
  {n: 'Aktarım ve soğurma katsayıları', f: String.raw`\mu_{tr}=\mu\,\frac{\bar E_{tr}}{h\nu},\qquad \mu_{en}=\mu_{tr}(1-g)`,
   w: [[String.raw`\bar E_{tr}`, 'yüklü parçacıklara aktarılan ortalama enerji'], [String.raw`g`, 'frenleme ışınımına giden kesir (dokuda küçük)']],
   u: 'Foton akısını doza dönüştürmek için kullanılan katsayı μ_en/ρ\'dur.'}
],

kerma: [
  {n: 'Enerji akısından kerma', f: String.raw`K=\Psi\left(\frac{\mu_{tr}}{\rho}\right),\qquad K_{col}=\Psi\left(\frac{\mu_{en}}{\rho}\right)`,
   w: [[String.raw`\Psi`, String.raw`enerji akısı (J m\(^{-2}\))`], [String.raw`\mu_{tr}/\rho,\ \mu_{en}/\rho`, 'kütle enerji aktarım ve soğurma katsayıları']],
   u: 'K = K_col + K_rad. Yalnızca çarpışma kerması yerel olarak depolanır.'},
  {n: 'Doz ve çarpışma kerması', f: String.raw`D=K_{col}\ \ (\text{CPE}),\qquad D=\beta\,K_{col}\ \ (\text{TCPE})`,
   w: [[String.raw`\beta`, 'birikim bölgesinin ötesinde 1\'den biraz büyük']],
   u: 'Yüklü parçacık dengesi birikim bölgesinde, arayüzlerin yakınında ve alan kenarında bozulur.'},
  {n: 'Bragg–Gray kavite bağıntısı', f: String.raw`D_{med}=D_{gas}\left(\frac{\bar S}{\rho}\right)^{med}_{gas}`,
   w: [[String.raw`D_{gas}`, 'kavitedeki gaza doz'], [String.raw`(\bar S/\rho)^{med}_{gas}`, 'ortalama kütle çarpışma durdurma gücü oranı']],
   u: 'Elektron akısını bozmayacak kadar küçük bir kavite gerektirir. Tüm iyon odası dozimetrisinin temelidir.'}
],

calibration: [
  {n: 'Suya soğurulan doz (TG-51 / TRS-398)', f: String.raw`D_w^Q = M\,k_Q\,N_{D,w}^{^{60}\text{Co}}`,
   w: [[String.raw`M`, 'tam düzeltilmiş oda okuması'], [String.raw`k_Q`, 'ışın kalitesi dönüşüm faktörü'], [String.raw`N_{D,w}^{^{60}\text{Co}}`, 'standart laboratuvarından alınan kalibrasyon katsayısı']],
   u: 'M; P_TP, P_ion, P_pol ve P_elec düzeltmelerini zaten içerir.'},
  {n: 'Sıcaklık–basınç düzeltmesi', f: String.raw`P_{TP}=\frac{273.2+T}{295.2}\cdot\frac{101.33}{P}`,
   w: [[String.raw`T`, 'odadaki sıcaklık (°C)'], [String.raw`P`, 'hava basıncı (kPa)']],
   u: 'Havalandırmalı odalar için. Referans koşullar 22 °C ve 101.33 kPa\'dır (TG-51); TRS-398 20 °C kullanır, bu durumda 295.2 yerine 293.2 yazılır.'},
  {n: 'İyon rekombinasyonu (iki gerilim yöntemi)', f: String.raw`P_{ion}=\frac{1-V_H/V_L}{M_H/M_L-V_H/V_L}`,
   w: [[String.raw`V_H,\,V_L`, 'yüksek ve düşük polarizasyon gerilimleri'], [String.raw`M_H,\,M_L`, 'bu gerilimlerdeki okumalar']],
   u: 'Bu biçim atımlı ışınlar (lineer hızlandırıcılar) içindir ve P_ion yaklaşık 1.05\'in altında kaldıkça güvenilirdir. Co-60 gibi sürekli ışınlarda gerilim oranlarının kareleri kullanılır.'},
  {n: 'Elektron referans derinliği', f: String.raw`d_{ref}=0.6\,R_{50}-0.1\ \text{cm}`,
   w: [[String.raw`R_{50}`, '%50 doz derinliği (cm)']],
   u: 'Her iki protokolde de elektron ışını kalibrasyonu için kullanılır.'}
],

pdd: [
  {n: 'Yüzde derin doz', f: String.raw`PDD(d)=100\,\frac{D_d}{D_{d_{max}}}`,
   w: [[String.raw`D_d`, 'merkezi eksende d derinliğindeki doz'], [String.raw`D_{d_{max}}`, 'maksimum derinlikteki doz']],
   u: 'Sabit SSD\'de tanımlanır. PDD enerji, alan boyutu ve SSD ile artar.'},
  {n: 'Ters kare yasası', f: String.raw`\frac{\dot D_1}{\dot D_2}=\left(\frac{r_2}{r_1}\right)^2`,
   w: [[String.raw`r_1,\,r_2`, 'kaynaktan uzaklıklar']],
   u: 'Boşlukta veya havada nokta kaynak için geçerlidir. Fantomda saçılma ve zayıflama da eklenmelidir.'},
  {n: 'Mayneord F faktörü', f: String.raw`F=\left(\frac{f_2+d_m}{f_1+d_m}\right)^2\left(\frac{f_1+d}{f_2+d}\right)^2`,
   w: [[String.raw`f_1,\,f_2`, 'eski ve yeni SSD'], [String.raw`d_m`, 'maksimum derinlik'], [String.raw`d`, 'ilgilenilen derinlik']],
   u: 'Yeni SSD\'deki PDD ≈ F × eski SSD\'deki PDD. Saçılmadaki değişimi yok saydığı için büyük alanlarda biraz fazla tahmin eder.'},
  {n: 'Eşdeğer kare alan', f: String.raw`s_{eq}=\frac{4A}{P}=\frac{2ab}{a+b}`,
   w: [[String.raw`a,\,b`, 'dikdörtgen alanın kenarları'], [String.raw`A/P`, 'alanın çevreye oranı']],
   u: 'Kare alan tablolarından PDD, TMR ve çıkış faktörlerini okumak için eşdeğer kareyi kullanın. Çok uzun alanlarda daha az doğrudur.'}
],

tmr: [
  {n: 'Doku–hava oranı', f: String.raw`TAR(d,r_d)=\frac{D_d}{D_{fs}}`,
   w: [[String.raw`D_d`, 'fantomda d derinliğindeki doz'], [String.raw`D_{fs}`, 'aynı noktada havadaki küçük bir doku kütlesine doz'], [String.raw`r_d`, 'o derinlikteki alan boyutu']],
   u: 'SSD\'den bağımsızdır. d_max\'ta geri saçılma (tepe saçılma) faktörüne eşittir.'},
  {n: 'Doku–maksimum oranı', f: String.raw`TMR(d,r_d)=\frac{D_d}{D_{d_{max}}}\ \ \text{(aynı nokta, aynı SAD)}`,
   w: [[String.raw`D_{d_{max}}`, 'aynı noktada, üstünde yalnızca d_max kadar doku varken doz']],
   u: 'Kaynak mesafesine bağlı olmadığı için izosentrik (SAD) tedavilerde tercih edilir.'},
  {n: 'PDD\'den TMR', f: String.raw`TMR(d,r_d)=\frac{PDD(d,r,f)}{100}\left(\frac{f+d}{f+d_m}\right)^2\frac{S_p(r_{d_m})}{S_p(r_d)}`,
   w: [[String.raw`f`, 'PDD verisinin SSD\'si'], [String.raw`r`, 'yüzeydeki alan boyutu'], [String.raw`S_p`, 'fantom saçılma faktörü']],
   u: 'İki büyüklükte alan boyutları farklı derinliklerde tanımlanır: PDD için yüzeyde r, TMR için derinlikte r_d.'},
  {n: 'Toplam saçılma faktörü', f: String.raw`S_{c,p}=S_c\,S_p`,
   w: [[String.raw`S_c`, 'kolimatör (kafa) saçılma faktörü, havada ölçülür'], [String.raw`S_p`, 'fantom saçılma faktörü']],
   u: 'S_c kolimatör ayarını, S_p hastada gerçekten ışınlanan alan boyutunu izler. Bloklar veya MLC alanı şekillendirdiğinde ikisi farklılaşır.'}
],

profiles: [
  {n: 'Geometrik penumbra', f: String.raw`p_{geom}=s\,\frac{SSD+d-SDD}{SDD}`,
   w: [[String.raw`s`, 'kaynak çapı'], [String.raw`SDD`, 'kaynak-diyafram (kolimatör) mesafesi'], [String.raw`d`, 'derinlik']],
   u: 'En çok Co-60 için önemlidir (s ≈ 1.5–2 cm). Kolimatörü hastaya yaklaştırmak penumbrayı azaltır.'},
  {n: 'Düzlük', f: String.raw`F=100\,\frac{D_{max}-D_{min}}{D_{max}+D_{min}}`,
   w: [[String.raw`D_{max},\,D_{min}`, 'alanın merkezî %80\'indeki maksimum ve minimum doz']],
   u: 'Özellikler genellikle 10 cm derinlikte %3 içindedir; kalite güvencesi referanstan değişimi izler (TG-142: ±%1). FFF ışınlarda bunun yerine düzsüzlük ve eğim kullanılır.'},
  {n: 'Simetri (nokta farkı)', f: String.raw`S=100\,\max\left|\frac{D(x)-D(-x)}{D_{CAX}}\right|`,
   w: [[String.raw`D(x),\,D(-x)`, 'eksene göre ayna simetrik noktalardaki dozlar'], [String.raw`D_{CAX}`, 'merkezi eksen dozu']],
   u: 'Düzleştirilmiş bölge içinde değerlendirilir. Bazı protokoller iki yarının altındaki alanların oranını kullanır.'}
],

mu: [
  {n: 'Sabit SSD kurulumu için MU', f: String.raw`MU=\frac{D}{\dot D_0\,S_c\,S_p\,(PDD/100)\,WF\,TF}`,
   w: [[String.raw`D`, 'derinlikteki reçete dozu'], [String.raw`\dot D_0`, 'referans çıkış (cGy/MU)'], [String.raw`WF,\,TF`, 'kama ve tepsi faktörleri']],
   u: 'Kalibrasyon mesafesi kullanılan uzatılmış SSD noktasında değilse bir ters kare düzeltmesi ekleyin.'},
  {n: 'İzosentrik kurulum için MU', f: String.raw`MU=\frac{D}{\dot D_0\,S_c\,S_p\,TMR\,WF\,TF\,(SCD/SAD)^2}`,
   w: [[String.raw`SCD`, 'kaynak-kalibrasyon noktası mesafesi'], [String.raw`SAD`, 'kaynak-eksen mesafesi']],
   u: 'S_c kolimatör alan boyutunu; S_p ve TMR izomerkezdeki alan boyutunu kullanır. Kalibrasyon izomerkezde yapılmışsa (SCD/SAD)² terimi 1\'dir.'}
],

isodose: [
  {n: 'Kamalı çift için kama açısı', f: String.raw`\theta_{wedge}=90^\circ-\frac{\phi}{2}`,
   w: [[String.raw`\phi`, 'ışın eksenleri arasındaki menteşe açısı']],
   u: 'Birbirine 90° açıyla duran iki ışın, kalın uçları birbirine bakan 45°\'lik kamalar gerektirir.'},
  {n: 'Kama faktörü', f: String.raw`WF=\frac{D_{wedged}}{D_{open}}`,
   w: [[String.raw`D_{wedged},\,D_{open}`, 'aynı derinlik ve MU\'da merkezi eksen dozları']],
   u: 'Derinliğe ve alan boyutuna bağlıdır; bu yüzden kullanılan koşullarda ölçün.'}
],

hetero: [
  {n: 'BT sayısı', f: String.raw`HU=1000\,\frac{\mu-\mu_{water}}{\mu_{water}}`,
   w: [[String.raw`\mu`, 'vokselin zayıflama katsayısı']],
   u: 'Su 0 HU, hava −1000 HU\'dur. Planlama sistemi HU\'yu, tarayıcınızda ölçülmüş bir kalibrasyon eğrisiyle elektron yoğunluğuna dönüştürür.'},
  {n: 'Etkin (radyolojik) derinlik', f: String.raw`d_{eff}=\sum_i \rho_{e,i}\,t_i`,
   w: [[String.raw`\rho_{e,i}`, 'i katmanının bağıl elektron yoğunluğu'], [String.raw`t_i`, 'i katmanının kalınlığı']],
   u: 'Yalnızca primer zayıflamayı düzeltir. Saçılmadaki lateral değişimi yok sayar.'},
  {n: 'TAR oranı düzeltmesi', f: String.raw`CF=\frac{TAR(d_{eff},r_d)}{TAR(d,r_d)}`,
   w: [[String.raw`d`, 'fiziksel derinlik']],
   u: 'Akciğerin arkasında 1\'in üstünde, kemiğin arkasında 1\'in altındadır. Arayüzlere yakın ve elektronik dengenin bozulduğu küçük alanlarda en az doğrudur.'}
],

volumes: [
  {n: 'CTV–PTV marjı (van Herk)', f: String.raw`M_{PTV}=2.5\,\Sigma+0.7\,\sigma`,
   w: [[String.raw`\Sigma`, 'sistematik hataların standart sapması'], [String.raw`\sigma`, 'rastgele hataların standart sapması']],
   u: 'Hastaların %90\'ının CTV\'de dozun en az %95\'ini almasını sağlar. Sistematik hatalar rastgele olanlardan çok daha ağır basar.'},
  {n: 'Bağımsız hataları birleştirme', f: String.raw`\Sigma=\sqrt{\textstyle\sum_i\Sigma_i^2},\qquad \sigma=\sqrt{\textstyle\sum_i\sigma_i^2}`,
   w: [[String.raw`\Sigma_i,\,\sigma_i`, 'tek tek hata kaynakları (kurulum, hareket, konturlama…)']],
   u: 'Bağımsız hataları asla doğrusal olarak değil, karelerin toplamının karekökü ile birleştirin. Konturlama hatası tamamen sistematiktir.'}
],

matching: [
  {n: 'Bitişik alanlar için cilt aralığı', f: String.raw`S=\frac{L_1}{2}\,\frac{d}{SSD_1}+\frac{L_2}{2}\,\frac{d}{SSD_2}`,
   w: [[String.raw`L_1,\,L_2`, 'yüzeydeki alan uzunlukları'], [String.raw`d`, 'alan kenarlarının buluşması gereken derinlik']],
   u: 'Alanlar d derinliğinde bitişir; üstünde soğuk bir üçgen, altında örtüşme bulunur.'},
  {n: 'Iraksama için kolimatör dönüşü', f: String.raw`\theta_{coll}=\arctan\frac{L_2/2}{SSD_2}`,
   w: [[String.raw`L_2`, 'ıraksaması eşleştirilen alanın uzunluğu']],
   u: 'Kraniyospinal ve meme–supraklaviküler birleştirmede kullanılır. Diğer düzlemdeki ıraksamayı bir masa dönüşü giderir.'}
],

electrons: [
  {n: 'Derinlik için pratik kurallar', f: String.raw`R_{90}\approx\frac{E}{3.2},\quad R_{80}\approx\frac{E}{2.8},\quad R_p\approx\frac{E}{2}\ \ \text{(cm)}`,
   w: [[String.raw`E`, 'nominal ışın enerjisi (MeV)'], [String.raw`R_p`, 'pratik menzil']],
   u: 'Enerjiyi hedef R₉₀ içinde kalacak şekilde seçin. Suda geçerlidir; diğer dokular için elektron yoğunluğuyla ölçekleyin.'},
  {n: 'Yüzeydeki ortalama enerji', f: String.raw`\bar E_0=2.33\,R_{50}`,
   w: [[String.raw`R_{50}`, '%50 doz derinliği (cm)']],
   u: 'Fantom yüzeyindeki ortalama enerjiyi MeV cinsinden verir.'},
  {n: 'Derinlikteki ortalama enerji (Harder)', f: String.raw`\bar E_z=\bar E_0\left(1-\frac{z}{R_p}\right)`,
   w: [[String.raw`z`, 'derinlik'], [String.raw`R_p`, 'pratik menzil']],
   u: 'Elektronlar derinlikle kabaca doğrusal olarak enerji kaybeder; suda cm başına yaklaşık 2 MeV.'}
],

brachy: [
  {n: 'TG-43 doz hızı (çizgi kaynak)', f: String.raw`\dot D(r,\theta)=S_K\,\Lambda\,\frac{G_L(r,\theta)}{G_L(r_0,\theta_0)}\,g_L(r)\,F(r,\theta)`,
   w: [[String.raw`S_K`, 'hava kerma şiddeti (U)'], [String.raw`\Lambda`, 'doz hızı sabiti (cGy h⁻¹ U⁻¹)'], [String.raw`G_L`, 'geometri fonksiyonu'], [String.raw`g_L(r)`, 'radyal doz fonksiyonu'], [String.raw`F(r,\theta)`, 'anizotropi fonksiyonu'], [String.raw`r_0,\theta_0`, 'referans nokta: 1 cm, 90°']],
   u: 'Sonsuz bir su ortamı varsayar. Cilde, akciğere veya aplikatör zırhlarına yakın dozlar olduğundan yüksek hesaplanır.'},
  {n: 'Hava kerma şiddeti', f: String.raw`S_K=\dot K_{air}(d)\,d^2`,
   w: [[String.raw`\dot K_{air}(d)`, 'd mesafesinde boşluktaki hava kerma hızı'], [String.raw`1\,\text{U}`, String.raw`\(1\ \mu\text{Gy m}^2\,\text{h}^{-1}=1\ \text{cGy cm}^2\,\text{h}^{-1}\)`]],
   u: 'Kaynak sertifikasındaki büyüklüktür. Kaynak geldiğinde bir kuyu tipi odayla doğrulayın.'},
  {n: 'Kalıcı implantın toplam dozu', f: String.raw`D_{perm}=\dot D_0\,\tau=1.44\,\dot D_0\,T_{1/2}`,
   w: [[String.raw`\dot D_0`, 'başlangıç doz hızı'], [String.raw`\tau`, 'ortalama ömür']],
   u: 'I-125 (T½ = 59.4 gün) ile 145 Gy\'lik bir prostat implantı yaklaşık 7 cGy/sa başlangıç doz hızı gerektirir.'}
],

hdr: [
  {n: 'Bekleme pozisyonlarından doz', f: String.raw`D(P)=\sum_i t_i\,\dot D_i(r_i)`,
   w: [[String.raw`t_i`, 'i pozisyonundaki bekleme süresi'], [String.raw`\dot D_i(r_i)`, 'o pozisyonun P noktasında oluşturduğu doz hızı']],
   u: 'Optimizasyon t_i değerlerini ayarlar. Bekleme süreleri 1/S_K ile ölçeklenir; kaynak bozundukça uzar.'}
],

shielding: [
  {n: 'Primer bariyer geçirgenliği', f: String.raw`B=\frac{P\,d^2}{W\,U\,T}`,
   w: [[String.raw`P`, 'zırhlama tasarım hedefi (Sv/hafta)'], [String.raw`d`, 'hedeften noktaya mesafe (m)'], [String.raw`W`, 'iş yükü (1 m\'de Gy/hafta)'], [String.raw`U`, 'kullanım faktörü'], [String.raw`T`, 'doluluk faktörü']],
   u: 'NCRP 151 tasarım hedefleri: kontrollü alanlar için P = 0.1 mSv/hafta, kontrolsüz alanlar için 0.02 mSv/hafta. Daha sıkı olabilecek ulusal mevzuatınızı kontrol edin.'},
  {n: 'Sızıntı bariyeri geçirgenliği', f: String.raw`B_L=\frac{1000\,P\,d^2}{W\,T}`,
   w: [[String.raw`1000`, '%0.1 kafa sızıntısı sınırının tersi']],
   u: 'Kullanım faktörü yoktur: sızıntı her yöne ulaşır. Tam sekonder bariyer için hasta saçılmasıyla birleştirin.'},
  {n: 'Onda bir değer katmanı sayısı', f: String.raw`n=-\log_{10}B`,
   w: [[String.raw`B`, 'gereken geçirgenlik']],
   u: 'Yukarı yuvarlayın; iki sekonder bileşen benzer kalınlık gerektiriyorsa bir HVL ekleyin.'},
  {n: 'Bariyer kalınlığı', f: String.raw`t=TVL_1+(n-1)\,TVL_e`,
   w: [[String.raw`TVL_1`, 'ilk onda bir değer katmanı'], [String.raw`TVL_e`, 'denge onda bir değer katmanı']],
   u: 'Işın bariyere girerken sertleştiği için ilk TVL daha büyüktür.'}
],

qa: [
  {n: 'Gama indeksi', f: String.raw`\gamma(\vec r_m)=\min_{\vec r_c}\sqrt{\frac{|\vec r_c-\vec r_m|^2}{\Delta d^2}+\frac{\left(D_c(\vec r_c)-D_m(\vec r_m)\right)^2}{\Delta D_M^2}}`,
   w: [[String.raw`\Delta d`, 'uyuşma mesafesi kriteri (örn. 2 mm)'], [String.raw`\Delta D_M`, 'doz farkı kriteri (örn. %3)'], [String.raw`D_m,\,D_c`, 'ölçülen ve hesaplanan dozlar']],
   u: 'γ ≤ 1 ise nokta geçer. TG-218, evrensel tolerans olarak global normalizasyonla %3/2 mm ve %95 geçme oranını önerir.'}
],

algorithms: [
  {n: 'Konvolüsyon–süperpozisyon', f: String.raw`D(\vec r)=\int T(\vec r^{\,\prime})\,K(\vec r-\vec r^{\,\prime})\,d^3r'`,
   w: [[String.raw`T`, 'TERMA: birim kütle başına salınan toplam enerji'], [String.raw`K`, 'enerji depolama (doz) kerneli']],
   u: 'Süperpozisyon kerneli her yol boyunca yoğunlukla ölçekler; bu da akciğerdeki elektron taşınımını kalem ışın yöntemlerinden çok daha iyi modeller.'},
  {n: 'Monte Carlo istatistiksel belirsizliği', f: String.raw`\sigma_{MC}\propto\frac{1}{\sqrt N}`,
   w: [[String.raw`N`, 'simüle edilen geçmiş sayısı']],
   u: 'Gürültüyü yarıya indirmek dört kat geçmiş ve dört kat hesaplama süresi gerektirir.'}
],

imrt: [
  {n: 'Kuadratik amaç fonksiyonu', f: String.raw`f(\vec w)=\sum_{i\in T}(D_i-D_p)^2+\sum_{j}\lambda_j\max(0,D_j-D_{lim})^2`,
   w: [[String.raw`\vec w`, 'ışıncık ağırlıkları'], [String.raw`D_p`, 'reçete edilen hedef dozu'], [String.raw`D_{lim}`, 'risk organı sınırı'], [String.raw`\lambda_j`, 'önem ağırlığı']],
   u: 'Yalnızca risk organının aşırı dozu cezalandırılır. λ\'yı artırmak hedef kapsamasından ödün vererek korumayı artırır.'},
  {n: 'Işıncık ağırlıklarından doz', f: String.raw`D_i=\sum_k A_{ik}\,w_k`,
   w: [[String.raw`A_{ik}`, 'k ışıncığının birim ağırlığı başına i vokseline doz (doz etki matrisi)']],
   u: 'Optimizasyon bu doğrusal model üzerinde çalışır; ardından yaprak dizileme ideal akıyı uygulanabilir MLC şekillerine dönüştürür.'}
],

dvh: [
  {n: 'Homojenite indeksi (ICRU 83)', f: String.raw`HI=\frac{D_{2\%}-D_{98\%}}{D_{50\%}}`,
   w: [[String.raw`D_{x\%}`, 'hedef hacmin en az %x\'inin aldığı doz']],
   u: '0 tamamen düzgün demektir. Tek noktalar güvenilir olmadığı için maksimum doz yerine D₂%, minimum yerine D₉₈% kullanılır.'},
  {n: 'Paddick konformite indeksi', f: String.raw`CI_{Paddick}=\frac{TV_{PIV}^2}{TV\cdot PIV}`,
   w: [[String.raw`TV`, 'hedef hacim'], [String.raw`PIV`, 'reçete izodozunun çevrelediği hacim'], [String.raw`TV_{PIV}`, 'reçete izodozu içindeki hedef hacim']],
   u: '1 idealdir. Hem hedefi ıskalamayı hem de sağlıklı dokuyu ışınlamayı cezalandırır.'},
  {n: 'Gradyan indeksi', f: String.raw`GI=\frac{PIV_{50\%}}{PIV}`,
   w: [[String.raw`PIV_{50\%}`, 'yarı reçete izodozunun çevrelediği hacim']],
   u: 'Dozun hedef dışında ne kadar hızlı düştüğünü ölçer. Düşük değer daha iyidir; iyi radyocerrahi planlarında yaklaşık 3 tipiktir.'}
],

protons: [
  {n: 'Menzil–enerji bağıntısı (Bragg–Kleeman)', f: String.raw`R=\alpha\,E^{p},\qquad \alpha\approx0.0022\ \text{cm MeV}^{-p},\ p\approx1.77`,
   w: [[String.raw`R`, 'sudaki menzil (cm)'], [String.raw`E`, 'başlangıç proton enerjisi (MeV)']],
   u: '150 MeV\'lik bir ışın yaklaşık 16 cm\'ye ulaşır. Menzil belirsizliği (yaklaşık %3.5 + 1 mm) çoğunlukla BT sayılarının durdurma gücüne dönüştürülmesinden kaynaklanır.'},
  {n: 'RBE ağırlıklı doz', f: String.raw`D_{RBE}=1.1\times D_{phys}`,
   w: [[String.raw`D_{phys}`, 'fiziksel doz (Gy)'], [String.raw`D_{RBE}`, 'Gy(RBE) cinsinden doz']],
   u: 'Klinik bir uzlaşıdır. RBE aslında Bragg pikinin distal ucuna doğru artar; bu da biyolojik menzili birkaç mm uzatabilir.'}
],

lq: [
  {n: 'Hücre sağkalımı (lineer–kuadratik)', f: String.raw`S=e^{-n(\alpha d+\beta d^2)}`,
   w: [[String.raw`n`, 'fraksiyon sayısı'], [String.raw`d`, 'fraksiyon başına doz (Gy)'], [String.raw`\alpha,\,\beta`, 'lineer ve kuadratik katsayılar']],
   u: 'Fraksiyonlar arasında tam onarım varsayar. Fraksiyon başına yaklaşık 8–10 Gy\'in üstünde daha az güvenilirdir.'},
  {n: 'Biyolojik etkin doz', f: String.raw`BED=n\,d\left(1+\frac{d}{\alpha/\beta}\right)`,
   w: [[String.raw`\alpha/\beta`, 'çoğu tümör ve erken etki için yaklaşık 10 Gy, geç etkiler için yaklaşık 3 Gy']],
   u: 'Yalnızca aynı α/β değerine sahip şemaları karşılaştırın. Hangi α/β değerini kullandığınızı her zaman belirtin.'},
  {n: '2 Gy fraksiyonlara eşdeğer doz', f: String.raw`EQD2=\frac{BED}{1+2/(\alpha/\beta)}=n\,d\,\frac{d+\alpha/\beta}{2+\alpha/\beta}`,
   w: [[String.raw`EQD2`, 'aynı etkiyi veren, 2 Gy fraksiyonlardaki toplam doz']],
   u: 'Şemaları karşılaştırmak ve yeniden ışınlama dozlarını toplamak için ortak birimdir.'},
  {n: 'Yeniden çoğalmayla BED', f: String.raw`BED=n\,d\left(1+\frac{d}{\alpha/\beta}\right)-\frac{\ln 2\,(T-T_k)}{\alpha\,T_p}`,
   w: [[String.raw`T`, 'toplam tedavi süresi (gün)'], [String.raw`T_k`, 'hızlanmış yeniden çoğalmanın başlama zamanı (≈ 21–28 gün)'], [String.raw`T_p`, 'potansiyel ikilenme süresi']],
   u: 'T > T_k için geçerlidir. Baş-boyun kanserinde tedavi aralarının günde yaklaşık 0.5–1 Gy\'e mal olmasını açıklar.'}
],

tcp: [
  {n: 'Poisson TCP', f: String.raw`TCP=e^{-N_0\,S}`,
   w: [[String.raw`N_0`, 'başlangıçtaki klonojen sayısı'], [String.raw`S`, 'yaşayan fraksiyon']],
   u: 'Kontrol, hiçbir klonojenin hayatta kalmaması demektir. Fazladan her onluk hücre öldürme yalnızca eğrinin dik kısmına yakın önem taşır.'},
  {n: 'Lojistik doz–yanıt', f: String.raw`P(D)=\frac{1}{1+(D_{50}/D)^{4\gamma_{50}}}`,
   w: [[String.raw`D_{50}`, '%50 yanıt için doz'], [String.raw`\gamma_{50}`, 'D₅₀\'deki normalize eğim']],
   u: 'γ₅₀ = 2, D₅₀ civarında dozdaki %1\'lik artışın olasılığı yaklaşık 2 yüzde puan yükselttiği anlamına gelir.'},
  {n: 'Genelleştirilmiş eşdeğer düzgün doz', f: String.raw`gEUD=\left(\sum_i v_i\,D_i^{1/n}\right)^n`,
   w: [[String.raw`v_i`, 'D_i dozunu alan hacim kesri'], [String.raw`n`, 'hacim etkisi parametresi (a = 1/n)']],
   u: 'n, 1\'e yakın: paralel organ (ortalama doz önemlidir, örn. akciğer, parotis). n, 0\'a yakın: seri organ (maksimum doz önemlidir, örn. omurilik).'},
  {n: 'Komplikasyonsuz kontrol', f: String.raw`P_+=TCP\,(1-NTCP)`,
   w: [[String.raw`NTCP`, 'normal doku komplikasyon olasılığı']],
   u: 'Kontrol ve komplikasyonun bağımsız olduğunu varsayar. Tepe noktası en iyi terapötik orana sahip dozu gösterir.'}
]

};
