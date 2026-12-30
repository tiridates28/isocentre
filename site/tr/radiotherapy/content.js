// Kurs içeriği (Türkçe): bölümler, modüller, metin, temel denklemler ve sorular.
// Yapı İngilizce content.js ile birebir aynıdır (id, part, level, figs, eqs, a).
// Matematik KaTeX ayraçlarını kullanır: \( \) ve \[ \].
window.RT_PARTS = [
  {id: 'p1', title: 'Temeller'},
  {id: 'p2', title: 'Foton ışını dozimetrisi'},
  {id: 'p3', title: 'Tedavi planlama'},
  {id: 'p4', title: 'Elektronlar ve brakiterapi'},
  {id: 'p5', title: 'Güvenlik ve kalite'},
  {id: 'p6', title: 'İleri teknikler'},
  {id: 'p7', title: 'Radyobiyolojinin temelleri'}
];

window.RT_MODULES = [
/* ---------------- BÖLÜM 1 ---------------- */
{
  id: 'decay', part: 'p1', level: 'Introductory',
  title: 'Radyoaktif bozunma ve denge',
  lede: 'Her brakiterapi kaynağı, kobalt cihazı ve kalibrasyon kontrol kaynağı aynı üstel yasaya uyar. Bir ana çekirdek radyoaktif bir kız çekirdeği beslediğinde iki aktivite birbirine kilitlenebilir.',
  figs: ['decay'],
  sections: [
    {h: 'Bozunma yasası', t: String.raw`<p>Bozunmamış çekirdek sayısı üstel olarak azalır: \(N(t)=N_0e^{-\lambda t}\). Aktivite \(A=\lambda N\) olduğundan o da aynı şekilde azalır. Yarı ömür \(T_{1/2}=\ln 2/\lambda\), ortalama ömür ise \(\tau = 1/\lambda = 1.44\,T_{1/2}\)'dir. Ortalama ömür brakiterapide önemlidir: kalıcı bir implant toplam dozunu, başlangıçtaki doz hızı \(1.44\,T_{1/2}\) boyunca sürmüş gibi verir.</p>`},
    {h: 'Ana çekirdek ve kız çekirdek', t: String.raw`<p>Bir ana çekirdek (\(\lambda_1\)) radyoaktif bir kız çekirdeğe (\(\lambda_2\)) bozunuyorsa, sıfırdan başlayan kız çekirdek aktivitesi şöyledir:
    \[A_2(t)=A_1(0)\,\frac{\lambda_2}{\lambda_2-\lambda_1}\left(e^{-\lambda_1 t}-e^{-\lambda_2 t}\right)\]
    Kız çekirdek aktivitesi \(t_{max}=\ln(\lambda_2/\lambda_1)/(\lambda_2-\lambda_1)\) anında tepe yapar.</p>
    <ul><li><b>Geçici denge</b> (ana çekirdeğin yarı ömrü kız çekirdeğinkinden biraz uzun, örn. Mo-99 → Tc-99m): birkaç kız çekirdek yarı ömrü sonra oran \(A_2/A_1=\lambda_2/(\lambda_2-\lambda_1)\) değerine, yani 1'in biraz üstüne oturur. Kız çekirdek, ana çekirdeğin yarı ömrüyle bozunur.</li>
    <li><b>Seküler denge</b> (ana çekirdek çok daha uzun ömürlü, örn. Ra-226 → Rn-222, Sr-90 → Y-90): aktiviteler eşitlenir.</li>
    <li><b>Denge yok</b> (ana çekirdek daha kısa ömürlü): ana çekirdek tükenir ve yalnızca kız çekirdeğin kendi bozunması kalır.</li></ul>`},
    {h: 'Bilmeniz gereken bozunma türleri', t: String.raw`<p>β⁻ bozunumu (Co-60, Cs-137, Ir-192 büyük ölçüde, Sr-90), β⁺ bozunumu ve elektron yakalama (I-125, Pd-103) ile α bozunumu (Ra-226). Elektron yakalama ve iç dönüşüm, karakteristik x-ışınları ve Auger elektronları yayan boşluklar bırakır; I-125 ve Pd-103'ün düşük enerjili (20–35 keV) fotonlar yaymasının nedeni budur.</p>`}
  ],
  eqs: [String.raw`A=A_0e^{-0.693\,t/T_{1/2}}`, String.raw`\tau=1.44\,T_{1/2}`, String.raw`t_{max}=\frac{\ln(\lambda_2/\lambda_1)}{\lambda_2-\lambda_1}`],
  qs: [
    {q: 'Bir Ir-192 HDR kaynağı (T½ = 73.8 gün) 370 GBq olarak yerleştiriliyor. 30 gün sonra aktivitesi nedir?', o: ['yaklaşık 280 GBq', 'yaklaşık 320 GBq', 'yaklaşık 225 GBq', 'yaklaşık 185 GBq'], a: 0, e: '370 × exp(−0.693 × 30/73.8) = 370 × 0.754 ≈ 279 GBq.'},
    {q: 'Geçici dengede kız çekirdek aktivitesi sonunda…', o: ['ana çekirdek aktivitesine tam olarak eşit olur', 'ana çekirdek aktivitesini λ2/(λ2−λ1) katı kadar aşar', 'kendi yarı ömrüyle bozunur', 'sabit kalır'], a: 1, e: 'Geçici dengede A2/A1 = λ2/(λ2−λ1) > 1 olur ve ikisi de ana çekirdeğin yarı ömrüyle bozunur (dallanma ihmal edilirse).'},
    {q: 'Kalıcı bir I-125 implantının (T½ = 59.4 gün) başlangıç doz hızı 7 cGy/sa. Verilen toplam doz nedir?', o: ['yaklaşık 100 Gy', 'yaklaşık 144 Gy', 'yaklaşık 70 Gy', 'yaklaşık 200 Gy'], a: 1, e: 'D = Ḋ0 × 1.44 × T½ = 7 cGy/sa × 1.44 × 59.4 × 24 sa ≈ 14 370 cGy ≈ 144 Gy.'}
  ]
},
{
  id: 'xray', part: 'p1', level: 'Introductory',
  title: 'X-ışını üretimi',
  lede: 'Yüksek Z\'li bir hedefte yavaşlayan elektronlar sürekli bir frenleme ışınımı (bremsstrahlung) spektrumu ve bunun üstünde karakteristik çizgiler oluşturur. Filtrasyon yumuşak ucu keser ve ışını sertleştirir.',
  figs: ['spectrum'],
  sections: [
    {h: 'Frenleme ışınımı', t: String.raw`<p>Çekirdeğin alanında sapan bir elektron ışıma yapar. En yüksek foton enerjisi elektronun kinetik enerjisine eşittir (Duane–Hunt sınırı); bu yüzden 100 kVp'lik bir tüp 100 keV'e kadar foton üretir. Filtresiz enerji akısı spektrumu enerjiyle yaklaşık doğrusal olarak azalır (Kramers): \(\Psi(E)\propto Z\,(E_0-E)\). Işınımsal enerji kaybının çarpışmalı kayba oranı yaklaşık \(ZE/800\)'dür (E, MeV cinsinden); bu nedenle tanısal bir tüpün enerjisinin yalnızca %1 kadarı x-ışınına dönüşürken megavoltaj enerjilerde büyük kısmı dönüşür.</p>`},
    {h: 'Karakteristik ışınım', t: String.raw`<p>Elektron tungstenin K kabuğundan bir elektron koparırsa (bağlanma enerjisi 69.5 keV), boşluk K çizgileri yayılarak dolar (Kα ≈ 59 keV, Kβ ≈ 67 keV). Bu çizgiler yalnızca K kenarının üstünde görülür. Megavoltaj enerjilerde karakteristik çizgiler ışının ihmal edilebilir bir kısmıdır.</p>`},
    {h: 'Açısal dağılım ve filtrasyon', t: String.raw`<p>Düşük enerjilerde frenleme ışınımı geniş bir açıya yayılır (kV tüplerinde yansıma hedefi kullanılmasının nedeni budur). Megavoltajda ise güçlü biçimde ileri yöne yoğunlaşır; bu yüzden lineer hızlandırıcılarda transmisyon hedefi ve düzleştirici filtre kullanılır. Ek filtrasyon (Al, Cu, Sn) düşük enerjili fotonları tercihli olarak uzaklaştırır: ortalama enerji ve yarı değer kalınlığı artar, şiddet azalır. kV aralığında ışın kalitesi HVL ile, megavoltajda ise \(\%dd(10)_x\) (TG-51) veya \(TPR_{20,10}\) (TRS-398) ile ifade edilir.</p>`}
  ],
  eqs: [String.raw`E_{max}=e\,V_{peak}`, String.raw`\frac{(dE/dx)_{rad}}{(dE/dx)_{col}}\approx\frac{ZE}{800}`],
  qs: [
    {q: '100 kVp\'lik bir ışına alüminyum filtre eklemek…', o: ['en yüksek foton enerjisini artırır', 'ortalama enerjiyi ve HVL\'yi artırır', 'yeni karakteristik çizgiler ekler', 'çıkışı artırır'], a: 1, e: 'Filtrasyon düşük enerjili fotonları uzaklaştırır. Uç nokta (kVp ile belirlenir) değişmez; ortalama enerji ve HVL artarken çıkış azalır.'},
    {q: '6 MV\'lik bir lineer hızlandırıcı neden transmisyon hedefi kullanır?', o: ['Megavoltaj frenleme ışınımı ileri yöne yoğunlaşır', 'Karakteristik çizgiler üretmek için', 'Nötronları soğurmak için', 'Yalnızca odak noktası sıcaklığını düşürmek için'], a: 0, e: 'MV enerjilerde frenleme ışınımı çoğunlukla elektronun hareket yönünde yayılır; bu yüzden fotonlar ince bir hedefin arka yüzünden alınır.'},
    {q: 'Tungsten K çizgileri spektrumda yalnızca şu durumda görülür:', o: ['filtrasyon 2 mm Al\'yi aşarsa', 'tüp gerilimi K kabuğu bağlanma enerjisini (69.5 kV) aşarsa', 'akım 100 mA\'yı aşarsa', 'döner anot kullanılırsa'], a: 1, e: 'Gelen elektronlar K kabuğu elektronlarını koparabilmelidir; bu yüzden kVp 69.5 kV\'u aşmalıdır.'}
  ]
},
{
  id: 'linac', part: 'p1', level: 'Introductory',
  title: 'Medikal lineer hızlandırıcı',
  lede: 'Elektronu tabancadan hastaya kadar izleyin. Ne işe yaradığını görmek için tedavi kafasının herhangi bir bileşenini seçin ve foton ile elektron modu arasında geçiş yapın.',
  figs: ['linac'],
  sections: [
    {h: 'Hızlandırma', t: String.raw`<p>Modülatör, RF kaynağına yüksek gerilim atımları iletir: magnetron (düşük enerjili cihazlar) veya klistron yükselteci (yüksek enerjiler). Yaklaşık 3 GHz'lik (S bandı) mikrodalgalar bir dalga kılavuzuyla hızlandırıcı yapıya taşınır. Tabancadan çıkan elektronlar mikrodalga alanına binerek birkaç MeV'ten yaklaşık 20 MeV'e kadar enerji kazanır. Duran dalga yapıları daha kısadır (yandan bağlı kaviteler); ilerleyen dalga yapıları daha uzundur ve sonunda bir RF yükü gerektirir.</p>`},
    {h: 'Bükme ve tedavi kafası', t: String.raw`<p>270°'lik akromatik bükücü mıknatıs ışını hastaya doğru çevirir ve enerjileri biraz farklı elektronları aynı noktaya geri getirir. Foton modunda ışın bir hedefe çarpar; primer kolimatör en büyük koniyi belirler; düzleştirici filtre (ortası kalın) profili bir referans derinlikte düz hâle getirir. Düzleştirici filtresiz (FFF) ışınlarda daha yüksek doz hızı ve daha az kafa saçılması için bu filtre çıkarılır. Çift, kapalı monitör odaları dozu (monitör birimleri), düzlüğü ve simetriyi ölçer. Çeneler ve çok yapraklı kolimatör (MLC) alanı şekillendirir.</p>`},
    {h: 'Elektron modu', t: String.raw`<p>Hedef geri çekilir ve çift saçıcı folyolar dar kalem ışını yayar. Işın akımı çok daha düşüktür. Elektronlar havada güçlü biçimde saçıldığı için bir aplikatör (koni) alanı cilde yakın kolime eder; özel kesilmiş bloklar alanı şekillendirir.</p>`}
  ],
  eqs: [String.raw`1\,\text{MU} \equiv 1\,\text{cGy at } d_{max},\ 10\times10\,\text{cm}^2,\ \text{reference SSD/SAD (typical)}`],
  qs: [
    {q: 'Elektron modunda hangi bileşen ışın yolundan çıkarılır?', o: ['Monitör odası', 'Hedef ve düzleştirici filtre', 'Bükücü mıknatıs', 'Çeneler'], a: 1, e: 'Elektron modunda x-ışını hedefi ve düzleştirici filtre dışarı alınır, saçıcı folyolar içeri girer.'},
    {q: '270°\'lik akromatik bükücü mıknatısın temel amacı nedir?', o: ['Düşük enerjili fotonları filtrelemek', 'Farklı enerjili elektronları aynı odak noktasına getirmek', 'Mikrodalga üretmek', 'MLC\'yi yönlendirmek'], a: 1, e: 'Akromatik mıknatıs, belirli bir enerji yayılımına sahip elektronları tek bir noktaya odaklar; böylece odak noktası küçük ve kararlı kalır.'},
    {q: 'Klistronun magnetrondan farkı şudur:', o: ['bir osilatör değil, RF yükseltecidir', 'hızlandırma için elektron üretir', 'yalnızca düşük enerjide çalışır', 'modülatör gerektirmez'], a: 0, e: 'Klistron bir osilatörden gelen düşük güçlü RF\'yi yükseltir; magnetron ise RF\'yi kendisi üretir.'}
  ]
},
{
  id: 'interactions', part: 'p1', level: 'Introductory',
  title: 'Fotonların madde ile etkileşimi',
  lede: 'Hangi etkileşimin baskın olduğu foton enerjisine ve soğurucunun atom numarasına bağlıdır. Bu tek harita, megavoltaj ışınlarının kemiği neden koruduğunu ve kurşun zırhların neden işe yaradığını açıklar.',
  figs: ['attenuation', 'dominance', 'compton'],
  sections: [
    {h: 'Zayıflama', t: String.raw`<p>Dar bir ışın üstel olarak zayıflar: \(I=I_0e^{-\mu x}\). Lineer zayıflama katsayısı \(\mu\); fotoelektrik (\(\tau\)), koherent (\(\sigma_{coh}\)), Compton (\(\sigma_C\)) ve çift oluşumu (\(\kappa\)) katsayılarının toplamıdır. Kütle katsayısı \(\mu/\rho\) yoğunluk bağımlılığını ortadan kaldırır. Yarı değer kalınlığı \(HVL=0.693/\mu\), onda bir değer kalınlığı \(TVL=2.303/\mu\)'dür. Geniş bir ışında saçılan fotonlar dedektöre ulaştığı için geçirgenlik daha yüksektir; bu bir birikim faktörü \(B\) ile yazılır: \(I=B\,I_0e^{-\mu x}\).</p>`},
    {h: 'Üç temel etkileşim', t: String.raw`<ul><li><b>Fotoelektrik olay</b>: foton bağlı (çoğunlukla K kabuğu) bir elektron tarafından soğurulur. \(\tau/\rho \propto Z^3/E^3\). Düşük enerjide ve yüksek Z'de baskındır; kV görüntülemede kemik/yumuşak doku kontrastını ve soğurma kenarlarını oluşturur.</li>
    <li><b>Compton saçılması</b>: foton gevşek bağlı bir elektrondan saçılır. Gram başına Z'den neredeyse bağımsızdır (gram başına elektron sayısına bağlıdır; bu sayı hidrojen dışında neredeyse sabittir). Dokuda yaklaşık 30 keV ile 25 MeV arasında baskındır; bu yüzden megavoltaj dozu neredeyse yoğunlukla ölçeklenir ve kemik fazladan doz soğurmaz.</li>
    <li><b>Çift oluşumu</b>: çekirdek alanında 1.022 MeV'in üstündeki bir foton bir elektron ve bir pozitrona dönüşür. \(\kappa/\rho\propto Z\)'dir ve enerjiyle artar. Üçlü oluşum (bir elektronun alanında) 2.044 MeV gerektirir.</li></ul>`},
    {h: 'Compton kinematiği', t: String.raw`<p>\(\alpha=h\nu/m_0c^2\) olmak üzere saçılan fotonun enerjisi \(h\nu'=h\nu/[1+\alpha(1-\cos\theta)]\)'dir. İki sınırı akılda tutmakta yarar var: 90° saçılan bir foton en fazla 0.511 MeV, geri saçılan (180°) bir foton ise gelen enerji ne olursa olsun en fazla 0.255 MeV taşır. Zırhlamada saçılan ışınımın görece yumuşak olmasının nedeni budur.</p>`},
    {h: 'Enerji aktarımı ve soğurma', t: String.raw`<p>Enerji aktarım katsayısı \(\mu_{tr}=\mu\,\bar E_{tr}/h\nu\) yüklü parçacıklara verilen enerjiyi gösterir; enerji soğurma katsayısı \(\mu_{en}=\mu_{tr}(1-g)\) ise frenleme ışınımı olarak yeniden yayılan \(g\) kesrini çıkarır. Suda, tedavi enerjilerinde \(g\) küçüktür.</p>`}
  ],
  eqs: [String.raw`I=I_0e^{-\mu x}`, String.raw`HVL=\frac{0.693}{\mu}`, String.raw`h\nu'=\frac{h\nu}{1+\alpha(1-\cos\theta)}`, String.raw`\mu_{en}=\mu_{tr}(1-g)`],
  qs: [
    {q: '6 MV\'de yumuşak dokuda baskın etkileşim hangisidir?', o: ['Fotoelektrik', 'Compton saçılması', 'Çift oluşumu', 'Koherent saçılma'], a: 1, e: 'Z ≈ 7.4 için Compton saçılması yaklaşık 30 keV\'den 25 MeV\'e kadar baskındır.'},
    {q: '90° saçılan bir fotonun en yüksek enerjisi nedir?', o: ['0.255 MeV', '0.511 MeV', '1.022 MeV', 'gelen enerjiye eşit'], a: 1, e: 'θ = 90°\'de hν′ = hν/(1+α); hν → ∞ iken hν′ → m0c² = 0.511 MeV.'},
    {q: 'Bir malzemenin μ değeri 0.0693 cm⁻¹. Bu malzemenin 30 cm\'si kaç HVL eder?', o: ['2', '3', '4.3', '30'], a: 1, e: 'HVL = 0.693/0.0693 = 10 cm; dolayısıyla 30 cm, 3 HVL eder (geçirgenlik 1/8).'},
    {q: 'Fotoelektrik kütle zayıflama katsayısı yaklaşık olarak nasıl değişir?', o: ['Z/E', 'Z³/E³', 'Z\'den bağımsız', 'Z·E'], a: 1, e: 'τ/ρ ∝ Z³/E³ (yaklaşık); yüksek Z ve düşük enerjide baskın olmasının nedeni budur.'}
  ]
},
{
  id: 'kerma', part: 'p1', level: 'Intermediate',
  title: 'Kerma, soğurulan doz ve denge',
  lede: 'Fotonlar enerjiyi bir noktada elektronlara aktarır; elektronlar bu enerjiyi daha ileride bırakır. İkisi arasındaki fark birikim (build-up) bölgesidir.',
  figs: ['kerma'],
  sections: [
    {h: 'Büyüklükler', t: String.raw`<p><b>Işınlama (exposure)</b> \(X=dQ/dm\), havada tanımlıdır (C/kg) ve yaklaşık 3 MeV'in altındaki fotonlar için geçerlidir. <b>Kerma</b> \(K=dE_{tr}/dm\), birim kütle başına yüklü parçacıklara aktarılan enerjidir; çarpışma kerması \(K_{col}=\Psi\,(\mu_{en}/\rho)\) ve ışınımsal kerma olarak ikiye ayrılır. <b>Soğurulan doz</b> \(D=d\bar\varepsilon/dm\), birim kütleye verilen enerjidir (Gy = J/kg). Havada \(K_{col}=X\,(W/e)_{air}\)'dir ve \(W/e = 33.97\) J/C'dir.</p>`},
    {h: 'Yüklü parçacık dengesi', t: String.raw`<p>Yüklü parçacık dengesinde (CPE) küçük bir hacme giren elektron enerjisi çıkana eşittir; bu yüzden \(D=K_{col}\) olur. Yüzeye yakın bölgede, daha yukarıda harekete geçmiş olması gereken elektronlar eksiktir: kerma yüzeyde en yüksekken doz birikerek artar. Daha derinde, fotonların zayıflaması nedeniyle gelen elektronlar akının daha yüksek olduğu biraz yukarıdan gelir; bu yüzden doz, çarpışma kermasını sabit bir \(\beta>1\) çarpanıyla aşar: bu <b>geçici</b> CPE'dir. Doz ve kerma \(d_{max}\) civarında kesişir.</p>`},
    {h: 'Kavite teorisi', t: String.raw`<p>Dedektörler kendi duyarlı ortamlarındaki dozu ölçer. Bragg–Gray teorisi küçük bir gaz kavitesindeki dozu çevredeki ortamın dozuna bağlar: \(D_{med}=D_{gas}\,(\bar S/\rho)^{med}_{gas}\); kavite elektron akısını bozmadığı sürece geçerlidir. Spencer–Attix teorisi bunu delta ışınları için bir kesme enerjisi \(\Delta\) ile genişletir. Büyük dedektörlerde (elektron menzillerine göre) bunun yerine kütle enerji soğurma katsayılarının oranı geçerlidir (Burlin teorisi ikisi arasında köprü kurar).</p>`}
  ],
  eqs: [String.raw`K_{col}=\Psi\left(\frac{\mu_{en}}{\rho}\right)`, String.raw`D=\beta\,K_{col}\ \ (\text{TCPE})`, String.raw`D_{med}=D_{gas}\left(\frac{\bar S}{\rho}\right)^{med}_{gas}`],
  qs: [
    {q: 'Megavoltaj bir ışında dmax\'ın ötesinde soğurulan doz, çarpışma kermasına göre…', o: ['biraz daha yüksektir (β > 1)', 'tam olarak eşittir', 'biraz daha düşüktür', 'sıfırdır'], a: 0, e: 'Geçici CPE altında D = βKcol olur ve β 1\'den biraz büyüktür; çünkü elektronlar foton akısının daha büyük olduğu yukarıdan gelir.'},
    {q: 'Bragg–Gray teorisi kavitenin şu koşulu sağlamasını gerektirir:', o: ['elektron menzilinden büyük olması', 'yüklü parçacık akısını bozmaması', 'havadan yapılmış olması', 'yalnızca fotonlarla CPE\'de olması'], a: 1, e: 'Kavite elektron akısını bozmayacak kadar küçük olmalı ve içindeki doz onu geçen elektronlardan gelmelidir.'},
    {q: '1 R\'lik (2.58×10⁻⁴ C/kg) ışınlamanın havada oluşturduğu çarpışma kerması yaklaşık nedir?', o: ['8.76 mGy', '1 mGy', '33.97 mGy', '0.876 mGy'], a: 0, e: 'Kcol = X × W/e = 2.58×10⁻⁴ × 33.97 = 8.76×10⁻³ Gy.'}
  ]
},
{
  id: 'calibration', part: 'p1', level: 'Intermediate',
  title: 'Referans dozimetri (TG-51 ve TRS-398)',
  lede: 'Mutlak çıkış kalibrasyonu, bir iyon odası okumasını suya doza dönüştürür. Gerçekçi sayılarla eksiksiz bir TG-51 tarzı hesabı adım adım yapın.',
  figs: ['tg51'],
  sections: [
    {h: 'Formalizm', t: String.raw`<p>AAPM TG-51 ve IAEA TRS-398, Co-60 ışınında suya soğurulan doz cinsinden kalibre edilmiş bir oda, \(N_{D,w}^{60Co}\), ve bir ışın kalitesi dönüşüm faktörü \(k_Q\) kullanır:
    \[D_w^Q = M\,k_Q\,N_{D,w}^{60Co}\]
    Düzeltilmiş okuma \(M = P_{ion}\,P_{TP}\,P_{elec}\,P_{pol}\,M_{raw}\)'dir.</p>`},
    {h: 'Düzeltmeler', t: String.raw`<ul><li>\(P_{TP}=\dfrac{273.2+T}{273.2+22}\cdot\dfrac{101.33}{P}\) (TG-51 referansı 22 °C; TRS-398 20 °C kullanır). Havalandırmalı odadaki hava yoğunluğu, içindeki gazın kütlesini değiştirir.</li>
    <li>\(P_{ion}\) rekombinasyonu düzeltir ve iki gerilimdeki okumalardan bulunur. Atımlı ışınlar için \(P_{ion}=\dfrac{1-V_H/V_L}{M_{raw}^H/M_{raw}^L-V_H/V_L}\).</li>
    <li>\(P_{pol}\) iki polaritedeki okumaların ortalamasını alır; \(P_{elec}\) elektrometre kalibrasyon faktörüdür.</li></ul>`},
    {h: 'Işın kalitesi ve kurulum', t: String.raw`<p>TG-51 foton kalitesini \(\%dd(10)_x\) ile belirtir: 10 cm'deki yalnızca fotonlara ait yüzde derin doz (10×10 alan, SSD 100 cm); 10 MV ve üzerindeki enerjilerde elektron kontaminasyonunu gidermek için 1 mm kurşun folyo ile ölçülür. TRS-398 \(TPR_{20,10}\) kullanır. Fotonlar için referans derinlik 10 cm'dir. Elektronlarda kalite \(R_{50}\), referans derinlik ise \(d_{ref}=0.6R_{50}-0.1\) cm'dir. TG-51'e eklenen güncel foton eki, oda özelliklerini ve \(k_Q\) değerlerini sıkılaştırır. \(d_{max}\)'taki doz daha sonra PDD'ye (SSD kurulumu) veya TMR'ye (SAD kurulumu) bölünerek elde edilir.</p>`}
  ],
  eqs: [String.raw`D_w^Q = M\,k_Q\,N_{D,w}^{60Co}`, String.raw`P_{TP}=\frac{273.2+T}{295.2}\cdot\frac{101.33}{P}`, String.raw`d_{ref}^{e^-}=0.6R_{50}-0.1\ \text{cm}`],
  qs: [
    {q: 'Fantomdaki sıcaklık 24 °C, basınç 99.0 kPa. P_TP yaklaşık kaçtır?', o: ['1.030', '0.970', '1.000', '1.007'], a: 0, e: 'P_TP = (297.2/295.2) × (101.33/99.0) = 1.0068 × 1.0235 ≈ 1.030.'},
    {q: '10 MV ve üzerinde %dd(10)x ölçülürken neden kurşun folyo kullanılır?', o: ['Işını sertleştirmek için', 'Tedavi kafasından gelen kontaminant elektronları gidermek için', 'Okumayı artırmak için', 'Oda sapını zırhlamak için'], a: 1, e: 'Elektron kontaminasyonu ölçülen %dd değerini yükseltir; folyo bunu giderir, böylece foton bileşeni %dd(10)x türetilebilir.'},
    {q: 'R50 = 5.0 cm olan bir elektron ışını için TG-51 referans derinliği nedir?', o: ['2.9 cm', '3.0 cm', '5.0 cm', '1.5 cm'], a: 0, e: 'dref = 0.6 × 5.0 − 0.1 = 2.9 cm.'}
  ]
},
/* ---------------- BÖLÜM 2 ---------------- */
{
  id: 'pdd', part: 'p2', level: 'Introductory',
  title: 'Yüzde derin doz',
  lede: 'Derin doz; enerjiye, alan boyutuna, derinliğe ve kaynak-cilt mesafesine bağlıdır. Her birini değiştirin ve dmax\'ı, düşüşü ve ters kare etkisini izleyin.',
  figs: ['pdd'],
  sections: [
    {h: 'Tanım', t: String.raw`<p>\(PDD(d,A,f,h\nu)=100\cdot D_d/D_{d_{max}}\), merkezi eksende, yüzeydeki alan boyutu \(A\) ve SSD \(f\) için tanımlanır. \(d_{max}\)'ın ötesinde PDD zayıflama ve ters kare nedeniyle azalır; büyük alanlardan gelen saçılma bunu kısmen dengeler.</p>`},
    {h: 'Onu ne değiştirir', t: String.raw`<ul><li><b>Enerji</b>: yüksek enerji \(d_{max}\)'ı derine taşır (Co-60 0.5 cm, 6 MV ≈ 1.5 cm, 10 MV ≈ 2.5 cm, 18 MV ≈ 3.2 cm) ve ışını daha girici yapar; yüzey dozu düşer (cilt koruma).</li>
    <li><b>Alan boyutu</b>: büyük alanlar fantom saçılmasını artırır ve derinlikteki PDD'yi yükseltir. Etki düşük enerjilerde daha büyüktür.</li>
    <li><b>SSD</b>: uzun SSD, hasta boyunca bağıl ters kare düşüşü daha küçük olduğu için PDD'yi artırır.</li></ul>`},
    {h: 'Mayneord F faktörü', t: String.raw`<p>SSD \(f_1\)'de ölçülen PDD'yi \(f_2\)'ye dönüştürmek için (yüzeyde aynı alan boyutu) şu çarpanla çarpın:
    \[F=\left(\frac{f_2+d_m}{f_1+d_m}\right)^2\left(\frac{f_1+d}{f_2+d}\right)^2\]
    Yalnızca ters kareyi hesaba katar; saçılmanın da değiştiği büyük alan ve derinliklerde değişimi olduğundan fazla tahmin etme eğilimindedir.</p>`},
    {h: 'Eşdeğer kare', t: String.raw`<p>\(a\times b\) boyutlu dikdörtgen bir alan, kenarı \(4A/P=2ab/(a+b)\) olan bir kareyle yaklaşık aynı merkezi eksen saçılmasına sahiptir. Düzensiz alanlarda Clarkson integrasyonu dilimlerden gelen saçılmayı toplar.</p>`}
  ],
  eqs: [String.raw`PDD=100\,\frac{D_d}{D_{d_{max}}}`, String.raw`F=\left(\frac{f_2+d_m}{f_1+d_m}\right)^2\left(\frac{f_1+d}{f_2+d}\right)^2`, String.raw`s_{eq}=\frac{4A}{P}=\frac{2ab}{a+b}`],
  qs: [
    {q: 'SSD\'yi 100\'den 120 cm\'ye çıkarmak (yüzeyde aynı alan) 10 cm\'deki PDD\'yi…', o: ['artırır', 'azaltır', 'değiştirmez', 'TMR\'ye eşitler'], a: 0, e: 'Uzun SSD\'de dmax ile derinlik arasındaki bağıl ters kare düşüşü daha küçüktür; bu yüzden PDD artar (Mayneord F > 1).'},
    {q: '6 × 24 cm\'lik bir alanın eşdeğer karesi nedir?', o: ['15 cm', '9.6 cm', '12 cm', '18 cm'], a: 1, e: '2ab/(a+b) = 2 × 6 × 24 / 30 = 9.6 cm.'},
    {q: 'Hangi enerjinin dmax değeri en derindedir?', o: ['Co-60', '6 MV', '10 MV', '18 MV'], a: 3, e: 'İkincil elektronlar daha uzağa gittiği için dmax enerjiyle artar: 18 MV için yaklaşık 3–3.5 cm.'}
  ]
},
{
  id: 'tmr', part: 'p2', level: 'Intermediate',
  title: 'TAR, TMR ve izosentrik kurulumlar',
  lede: 'İzosentrik tedavilerde kaynak-eksen mesafesi sabittir, derinlik değişir. Sabit bir noktada tanımlanan oranlar ters kare terimini tablolardan çıkarır.',
  figs: ['tmr'],
  sections: [
    {h: 'Tanımlar', t: String.raw`<p><b>TAR</b> \(=D_d/D_{fs}\): derinlikteki dozun aynı noktada serbest uzaydaki doza oranı (Co-60 için kullanışlıdır, MV'de birikim başlığı nedeniyle zahmetlidir). <b>TPR</b> \(=D_d/D_{d_0}\): derinlikteki dozun aynı noktada bir referans derinlikteki doza oranı. <b>TMR</b>, referans derinliği \(d_{max}\) olan bir TPR'dir. Nokta sabit olduğundan hepsi SSD'den büyük ölçüde bağımsızdır; alan boyutu noktanın bulunduğu derinlikte tanımlanır.</p>`},
    {h: 'PDD ile ilişkisi', t: String.raw`<p>\[TMR(d,r_d)=\frac{PDD(d,r,f)}{100}\left(\frac{f+d}{f+d_m}\right)^2\frac{S_p(r_{d_m})}{S_p(r_d)}\]
    Burada \(r_d=r(f+d)/f\), derinliğe izdüşürülmüş alan boyutudur. Aynı derinlikte TMR'nin her zaman PDD'den büyük olmasının nedeni ters kare terimidir.</p>`},
    {h: 'Saçılma faktörleri', t: String.raw`<p>Toplam saçılma faktörü \(S_{c,p}=S_c\times S_p\)'dir. Kolimatör (kafa) saçılması \(S_c\) havada bir mini fantomla ölçülür ve kolimatör ayarına bağlıdır; fantom saçılması \(S_p\) hastada ışınlanan alan boyutuna bağlıdır. Saçılma–hava oranları (SAR = TAR(r) − TAR(0)) düzensiz alanlar için Clarkson integrasyonunda kullanılır.</p>`}
  ],
  eqs: [String.raw`TMR(d,r_d)=\frac{PDD}{100}\left(\frac{f+d}{f+d_m}\right)^2\frac{S_p(r_{d_m})}{S_p(r_d)}`, String.raw`S_{c,p}=S_c\,S_p`],
  qs: [
    {q: 'Megavoltaj enerjilerde TMR\'nin TAR\'a tercih edilmesinin nedeni:', o: ['serbest uzay dozu pratik olmayan kalınlıkta bir birikim başlığı gerektirir', 'TMR SSD\'ye bağlıdır', 'TAR saçılmayı yok sayar', 'TMR ters kareyi içerir'], a: 0, e: 'Yüksek enerjilerde serbest uzayda doz ölçmek, CPE için yeterince kalın ve ışını bozan bir birikim başlığı gerektirir.'},
    {q: 'Aynı derinlik ve alan boyutunda TMR, PDD/100\'e göre…', o: ['daha büyüktür', 'daha küçüktür', 'aynıdır', 'ilişkisizdir'], a: 0, e: 'PDD, dmax ile d arasındaki ters kare düşüşünü içerir; TMR içermez.'},
    {q: 'Kolimatör saçılma faktörü Sc nasıl ölçülür?', o: ['büyük bir su fantomunda', 'havada, mini fantom veya birikim başlığıyla', '10 cm derinlikte, SSD 100 ile', 'filmle'], a: 1, e: 'Sc kafa saçılmasını ayırır; bu yüzden fantom saçılması dışlanmalıdır: havada mini fantomla ölçülür.'}
  ]
},
{
  id: 'profiles', part: 'p2', level: 'Intermediate',
  title: 'Işın profilleri, penumbra ve FFF',
  lede: 'Eksen dışı doz; penumbrayı, alanın düzlüğünü ve düzleştirici filtreyi kaldırmanın etkisini gösterir.',
  figs: ['profile'],
  sections: [
    {h: 'Penumbra', t: String.raw`<p>Penumbra genellikle %80–%20 mesafesi olarak verilir. Geometrik bir bileşeni (kaynak boyutu \(s\): \(p=s\,(SSD+d-SDD)/SDD\); SDD kaynak-diyafram mesafesi), kolimatör kenarından geçişe bağlı bir bileşeni ve derinlikle büyüyen, lateral elektron ve foton taşınımından kaynaklanan bir saçılma bileşeni vardır. Co-60'ın kaynağı 1–2 cm çapında olduğundan geometrik penumbrası bir lineer hızlandırıcınınkinden çok daha büyüktür.</p>`},
    {h: 'Düzlük ve simetri', t: String.raw`<p>Düzlük genellikle alanın merkezî %80'i içinde \(F=100\,(D_{max}-D_{min})/(D_{max}+D_{min})\) olarak tanımlanır. Simetri, eksene göre simetrik noktaları karşılaştırır. Düzleştirilmiş ışınlar yaklaşık 10 cm derinlikte düz olacak şekilde tasarlanır; bu yüzden \(d_{max}\) yakınında "boynuzlar" gösterir, derinde ise eksen dışı spektrum daha yumuşak olduğundan yuvarlaklaşır.</p>`},
    {h: 'Düzleştirici filtresiz ışınlar', t: String.raw`<p>FFF ışınlar merkezde tepe yapar; 2–4 kat doz hızı, daha az kafa saçılması ve daha az alan dışı doz sağlar; eksende spektrum biraz daha yumuşaktır. SRS/SBRT ve küçük alanlar için uygundur. FFF'de düzlük anlamlı değildir; bunun yerine düzsüzlük ve tepe konumu kullanılır.</p>`}
  ],
  eqs: [String.raw`p_{geom}=s\,\frac{SSD+d-SDD}{SDD}`, String.raw`F=100\,\frac{D_{max}-D_{min}}{D_{max}+D_{min}}`],
  qs: [
    {q: '2 cm çaplı bir Co-60 kaynağı, SSD 80 cm, SDD 50 cm. 5 cm derinlikteki geometrik penumbra nedir?', o: ['1.4 cm', '0.7 cm', '2.0 cm', '3.4 cm'], a: 0, e: 'p = 2 × (80 + 5 − 50)/50 = 2 × 35/50 = 1.4 cm.'},
    {q: 'Düzleştirilmiş bir ışında boynuzlar en belirgin olarak nerede görülür?', o: ['dmax yakınında', '20 cm derinlikte', 'yalnızca elektron ışınlarında', 'yalnızca FFF\'de alan kenarında'], a: 0, e: 'Düzleştirici filtre sığ derinlikte fazla düzeltme yapar; bu yüzden boynuzlar dmax yakınında görülür ve derinlikle kaybolur.'},
    {q: 'FFF ışınların temel avantajlarından biri:', o: ['daha yüksek doz hızı ve daha az kafa saçılması', 'daha iyi düzlük', 'daha derin giricilik', 'daha büyük maksimum alan boyutu'], a: 0, e: 'Filtre olmadan eksendeki foton akısı birkaç kat artar ve kafa saçılması azalır.'}
  ]
},
{
  id: 'mu', part: 'p2', level: 'Intermediate',
  title: 'Monitör birimi hesabı',
  lede: 'Elle yapılan hesap, her planın bağımsız kontrolüdür. SSD veya SAD kurulumunu seçin ve her faktörü takip edin.',
  figs: ['mucalc'],
  sections: [
    {h: 'SSD kurulumu', t: String.raw`<p>\[MU=\frac{D}{\dot D_0\;S_c(r_c)\;S_p(r)\;\tfrac{PDD(d,r,f)}{100}\;WF\;TF\;(\text{ISL if } f\ne f_{cal})}\]
    \(\dot D_0\) referans çıkıştır (\(d_{max}\)'ta, 10×10, kalibrasyon SSD'sinde cGy/MU). \(S_c\) kolimatör ayarını, \(S_p\) hasta yüzeyindeki alan boyutunu kullanır.</p>`},
    {h: 'SAD kurulumu', t: String.raw`<p>\[MU=\frac{D}{\dot D_0\;S_c(r_c)\;S_p(r_d)\;TMR(d,r_d)\;WF\;TF\;\left(\tfrac{SCD}{SAD}\right)^2}\]
    Cihaz SSD 100 cm'de \(d_{max}\)'ta kalibre edilmişse kalibrasyon noktası \(100+d_{max}\) cm'dedir; bu yüzden 100 cm'deki bir izomerkezde doz \(((100+d_{max})/100)^2\) kadar daha yüksektir.</p>`},
    {h: 'İyi uygulama', t: String.raw`<p>Bağımsız kontroller genellikle planlama sistemiyle birkaç yüzde içinde uyuşur (heterojen veya yüksek modülasyonlu planlarda toleranslar daha geniştir; bkz. AAPM TG-114 ve TG-219). Tipik uyuşmazlık kaynakları: inhomojenite düzeltmesi, eksen dışı noktalar, küçük alanlar, kamalar ve bloklar.</p>`}
  ],
  eqs: [String.raw`MU_{SSD}=\frac{D}{\dot D_0\,S_c\,S_p\,PDD/100\,WF\,TF}`, String.raw`MU_{SAD}=\frac{D}{\dot D_0\,S_c\,S_p\,TMR\,WF\,TF\,(SCD/SAD)^2}`],
  qs: [
    {q: '10 cm\'de 200 cGy, SAD kurulumu. Çıkış SCD 101.5 cm\'de 1.000 cGy/MU, Sc = 0.99, Sp = 1.00, TMR = 0.78. MU kaçtır?', o: ['yaklaşık 251', 'yaklaşık 259', 'yaklaşık 267', 'yaklaşık 200'], a: 0, e: 'ISL = (101.5/100)² = 1.030. MU = 200 / (1 × 0.99 × 1.00 × 0.78 × 1.030) ≈ 251.'},
    {q: 'SSD kurulumunda Sp hangi alan boyutunda değerlendirilir?', o: ['kolimatör ayarında', 'hasta yüzeyindeki alan boyutunda', 'derinlikteki alan boyutunda', '10 × 10 referansında'], a: 1, e: 'PDD tabanlı (SSD) hesaplarda fantom saçılması yüzeydeki alan boyutunu kullanır, çünkü PDD tabloları bu şekilde düzenlenmiştir.'},
    {q: 'Kama faktörünün 0.70 olması, açık alana göre MU\'nun nasıl olması gerektiğini gösterir?', o: ['yaklaşık %43 daha yüksek', '%30 daha düşük', '%30 daha yüksek', 'değişmez'], a: 0, e: 'MU, 1/WF ile ölçeklenir: 1/0.70 = 1.43.'}
  ]
},
/* ---------------- BÖLÜM 3 ---------------- */
{
  id: 'isodose', part: 'p3', level: 'Intermediate',
  title: 'İzodoz dağılımları ve ışın düzenleri',
  lede: 'Canlı bir planlama deneme alanı. Işınları birleştirin, ağırlıklandırın, kama ekleyin ve hasta boyutundaki bir fantomda izodoz dağılımının anında güncellendiğini görün.',
  figs: ['planner'],
  sections: [
    {h: 'Tek ve karşılıklı ışınlar', t: String.raw`<p>Tek bir ışın en yüksek dozunu girişe yakın verir. Paralel karşılıklı çiftler, ince hastalarda ve yüksek enerjilerde eksen boyunca düzgün bir doz verir; kalın hastalarda ve düşük enerjilerde kenarlar orta düzlemden fazla doz alır ("doku lateral etkisi"). Yüksek enerji bu fazlalığı azaltır.</p>`},
    {h: 'Çoklu alanlar', t: String.raw`<p>Üç ve dört alanlı düzenler (örn. pelvik kutu) dozu ışınların örtüştüğü yerde yoğunlaştırır ve giriş dozunu daha fazla dokuya yayar. Ağırlıklandırma yüksek doz bölgesinin yerini değiştirir. Normalizasyon genellikle izomerkeze veya hedefteki bir noktaya yapılır ve plan PTV'yi kapsayan bir izodoza reçete edilir.</p>`},
    {h: 'Kamalar', t: String.raw`<p>Kama, izodoz eğrilerini eğer; kama açısı bir referans derinlikte (genellikle 10 cm) tanımlanır. Menteşe açısı \(\phi\) (ışın eksenleri arasındaki açı) olan iki kamalı ışın için ideal kama açısı \(\theta = 90° - \phi/2\)'dir. Topuklar (kalın uçlar) birbirine bakar. Fiziksel kamalar ışını sertleştirir; dinamik (gelişmiş) kamalar ışınlama sırasında bir çeneyi hareket ettirir ve sertleştirmez.</p>`}
  ],
  eqs: [String.raw`\theta_{wedge}=90^\circ-\frac{\phi}{2}`],
  qs: [
    {q: 'İki ışın arasındaki menteşe açısı 90°. İdeal kama açısı nedir?', o: ['30°', '45°', '60°', '15°'], a: 1, e: 'θ = 90° − 90°/2 = 45°.'},
    {q: 'Karşılıklı 6 MV ışınlarla tedavi edilen kalın bir hastada giriş yüzeylerine yakın doz, orta düzleme göre genellikle…', o: ['daha yüksektir', 'daha düşüktür', 'eşittir', 'sıfırdır'], a: 0, e: 'Büyük ayrım ve düşük enerjide iki PDD\'nin toplamı yüzeylere yakın tepe yapar: yüksek enerji bunu azaltır.'},
    {q: 'Kamalı bir çiftte kamaların kalın uçları nereye bakmalıdır?', o: ['birbirine (menteşeye doğru)', 'birbirinden uzağa', 'her ikisi de anteriora', 'fark etmez'], a: 0, e: 'Menteşeye yakın bölge her iki ışından doz alır; topuklar orada dozu azaltarak bunu dengeler.'}
  ]
},
{
  id: 'hetero', part: 'p3', level: 'Intermediate',
  title: 'Hasta verileri ve inhomojenite düzeltmeleri',
  lede: 'Akciğer suya göre daha fazla radyasyon geçirir. Düşük yoğunluklu bir katmanın arkasındaki derin dozu nasıl değiştirdiğini ve basit düzeltmelerin nerede yetersiz kaldığını görün.',
  figs: ['hetero'],
  sections: [
    {h: 'Hasta verileri', t: String.raw`<p>BT; dış konturu, anatomiyi ve Hounsfield biriminden bağıl elektron yoğunluğuna dönüşüm eğrisi aracılığıyla elektron yoğunluğunu sağlar. Bu eğri her tarayıcı ve protokol için ölçülmelidir. Metal ve kontrast maddeden kaynaklanan artefaktlar yoğunlukları değiştirir; uygun durumlarda kontrast ve implantların yoğunluğu elle düzeltilmelidir.</p>`},
    {h: 'Düzeltme yöntemleri', t: String.raw`<ul><li><b>Eşdeğer yol uzunluğu (EPL, TAR oranı)</b>: fiziksel derinlik yerine radyolojik derinlik \(d'=\sum\rho_i t_i\) kullanılır. Primer zayıflamayı düzeltir; saçılma açısından inhomojenitenin boyutunu ve konumunu yok sayar.</li>
    <li><b>Batho üs yasası</b> ve <b>eşdeğer TAR</b>: saçılma geometrisini kısmen hesaba katar.</li>
    <li><b>Konvolüsyon/süperpozisyon ve Monte Carlo</b>: elektron taşınımını modeller; bu yüzden lateral elektronik dengesizliği gösterir.</li></ul>`},
    {h: 'Nerede önemlidir', t: String.raw`<p>Akciğerin ötesinde doz sudakinden yüksektir (düzeltme faktörü > 1). Yüksek enerjide ve küçük alanlarda akciğerin içinde lateral elektron dengesizliği penumbrayı genişletir ve merkezî dozu düşürür; akciğer–doku arayüzünde ise yeniden birikim görülür. Kalem ışın ve EPL yöntemleri bu durumlarda dozu olduğundan yüksek tahmin eder; akciğer SBRT'sinde 6 MV'nin sıklıkla tercih edilmesinin nedeni budur.</p>`}
  ],
  eqs: [String.raw`d_{eff}=\sum_i \rho_i\,t_i`, String.raw`CF=\frac{TAR(d_{eff},r_d)}{TAR(d,r_d)}`],
  qs: [
    {q: 'Bir ışın 3 cm doku, 8 cm akciğer (ρ = 0.25) ve 4 cm dokudan geçiyor. Radyolojik derinlik nedir?', o: ['9 cm', '15 cm', '11 cm', '7 cm'], a: 0, e: 'd_eff = 3 + 8 × 0.25 + 4 = 9 cm.'},
    {q: 'Akciğerdeki lateral elektronik dengesizliği en iyi hangi algoritma ele alır?', o: ['Eşdeğer yol uzunluğu', '1B ölçeklemeli kalem ışın', 'Monte Carlo', 'Clarkson integrasyonu'], a: 2, e: 'Monte Carlo (ve büyük ölçüde çökmüş koni ile ızgara tabanlı Boltzmann çözücüleri) elektronları açıkça taşır.'},
    {q: 'HU\'dan elektron yoğunluğuna dönüşüm eğrisi…', o: ['BT üreticisinin broşüründen alınmalıdır', 'her tarayıcı ve protokol için bir fantomla ölçülmelidir', 'tüm tarayıcılar için aynıdır', 'yalnızca MR için gereklidir'], a: 1, e: 'HU değerleri tarayıcıya, kVp\'ye ve rekonstrüksiyona bağlıdır: kalibrasyon bir yoğunluk fantomuyla ölçülmelidir.'}
  ]
},
{
  id: 'volumes', part: 'p3', level: 'Intermediate',
  title: 'Hedef hacimler ve marjlar',
  lede: 'ICRU hacimleri, görünür bir tümörü mikroskobik yayılım, hareket ve kurulum hatalarına rağmen dozu alacak bir hacme dönüştürür. Her marjı değiştirin ve PTV\'nin büyüdüğünü görün.',
  figs: ['volumes'],
  sections: [
    {h: 'ICRU 50, 62 ve 83', t: String.raw`<ul><li><b>GTV</b>: görünür veya ele gelen hastalık.</li>
    <li><b>CTV</b>: GTV artı subklinik yayılım (ve elektif tedavi edilen bölgeler).</li>
    <li><b>ITV</b> (ICRU 62): CTV artı hareket ve şekil değişikliği için iç marj; genellikle 4B-BT'den belirlenir.</li>
    <li><b>PTV</b>: CTV'nin reçete dozunu yüksek olasılıkla almasını sağlayan kurulum marjını ekler.</li>
    <li><b>OAR / PRV</b>: risk altındaki organlar; bir marjla genişletilerek planlama risk organı hacmine dönüştürülür.</li></ul>
    <p>ICRU 83 (IMRT) doz–hacim raporlaması ister: \(D_{50\%}\) (medyan), \(D_{98\%}\) (minimuma yakın), \(D_{2\%}\) (maksimuma yakın).</p>`},
    {h: 'Marj formülleri', t: String.raw`<p>Van Herk formülü, hastaların %90'ının CTV'de reçete dozunun en az %95'ini almasını sağlar: \(M_{PTV}=2.5\Sigma+0.7\sigma\). Burada \(\Sigma\) sistematik hataların, \(\sigma\) rastgele hataların standart sapmasıdır (her kaynaktan gelenler karelerin toplamının karekökü ile birleştirilir). Sistematik hatalar rastgele hatalardan yaklaşık üç kat daha önemlidir. Risk organları için McKenzie'nin formülü \(M_{PRV}=1.3\Sigma\pm0.5\sigma\)'dır.</p>`},
    {h: 'Görüntü kılavuzluğu', t: String.raw`<p>Günlük IGRT (kV/MV görüntüleme, CBCT, yüzey kılavuzluğu, MR kılavuzlu sistemler) her iki hatayı da azaltır, böylece marjlar küçülebilir. Solunum hareketi ITV, orta ventilasyon planlaması, gating, nefes tutma veya takip yöntemleriyle ele alınır.</p>`}
  ],
  eqs: [String.raw`M_{PTV}=2.5\,\Sigma+0.7\,\sigma`, String.raw`\Sigma=\sqrt{\textstyle\sum\Sigma_i^2},\ \ \sigma=\sqrt{\textstyle\sum\sigma_i^2}`],
  qs: [
    {q: 'Σ = 2 mm ve σ = 3 mm. Van Herk CTV–PTV marjı nedir?', o: ['7.1 mm', '5.0 mm', '6.1 mm', '3.6 mm'], a: 0, e: '2.5 × 2 + 0.7 × 3 = 5 + 2.1 = 7.1 mm.'},
    {q: 'İç organ hareketini hangi hacim hesaba katar?', o: ['GTV', 'CTV', 'ITV', 'PRV'], a: 2, e: 'ITV (ICRU 62), fizyolojik hareket ve şekil değişiklikleri için bir iç marj ekler.'},
    {q: 'ICRU 83\'te D2% neyi temsil eder?', o: ['maksimuma yakın dozu', 'minimuma yakın dozu', 'ortalama dozu', '2 cc\'ye dozu'], a: 0, e: 'D2%, hacmin en sıcak %2\'sinin aldığı dozdur: maksimuma yakın doz.'}
  ]
},
{
  id: 'matching', part: 'p3', level: 'Intermediate',
  title: 'Alan birleştirme ve kesişimler',
  lede: 'Bitişik alanlar ıraksar. Kenarlarının seçilen derinlikte, sıcak veya soğuk nokta oluşturmadan buluşması için ciltte bir aralık bırakın.',
  figs: ['matching'],
  sections: [
    {h: 'Aralık hesabı', t: String.raw`<p>\(d\) derinliğinde buluşan, uzunlukları \(L_1\) ve \(L_2\) (kendi SSD'lerinde tanımlı) olan iki alan için:
    \[S=\frac{L_1}{2}\cdot\frac{d}{SSD_1}+\frac{L_2}{2}\cdot\frac{d}{SSD_2}\]
    Birleşim derinliğinin üstünde soğuk bir üçgen, altında ise örtüşme ve sıcak bir bölge vardır. Tedavi süresince birleşim yerini kaydırmak (feathering) olası hataları yayar.</p>`},
    {h: 'Kraniyospinal ve ortogonal birleştirme', t: String.raw`<p>Kraniyospinal ışınlamada lateral kraniyal alanlar, spinal alanın ıraksamasına uyması için döndürülür (kolimatör açısı \(\theta_{coll}=\arctan(L_{spine}/2\,/\,SSD_{spine})\)); masa ise kraniyal alanın ıraksamasına uyması için döndürülür (\(\theta_{couch}=\arctan(L_{cranial}/2\,/\,SAD)\)). Yarım ışın bloklama (asimetrik çeneler) birleşim çizgisindeki ıraksamayı tamamen ortadan kaldırır. Modern IMRT/VMAT ve tomoterapi birleşim ihtiyacını azaltır.</p>`}
  ],
  eqs: [String.raw`S=\frac{L_1}{2}\frac{d}{SSD_1}+\frac{L_2}{2}\frac{d}{SSD_2}`, String.raw`\theta_{coll}=\arctan\frac{L_2/2}{SSD_2}`],
  qs: [
    {q: '20 cm ve 30 cm uzunluğundaki iki alan, her ikisi SSD 100 cm\'de, 5 cm derinlikte birleştiriliyor. Ciltteki aralık nedir?', o: ['1.25 cm', '2.5 cm', '0.5 cm', '1.0 cm'], a: 0, e: 'S = 10 × 5/100 + 15 × 5/100 = 0.5 + 0.75 = 1.25 cm.'},
    {q: 'Aralıkla bitiştirilmiş iki alanın birleşim derinliğinin altında ne bulunur?', o: ['örtüşen (sıcak) bir bölge', 'soğuk bir üçgen', 'doz yok', 'tüm derinliklerde mükemmel düzgünlük'], a: 0, e: 'Iraksayan kenarlar birleşim derinliğinde kesişir: üstünde aralık (soğuk), altında örtüşme (sıcak) vardır.'},
    {q: 'Birleşim çizgisinde yarım ışın bloklama neden kullanılır?', o: ['merkezi eksendeki ışın kenarı ıraksamaz', 'doz hızını iki katına çıkarır', 'PDD için aralık hesabını gereksiz kılar', 'MU\'yu azaltır'], a: 0, e: 'Merkezi eksende asimetrik bir çene ile alan kenarı ıraksamayan bir düzlem olur.'}
  ]
},
/* ---------------- BÖLÜM 4 ---------------- */
{
  id: 'electrons', part: 'p4', level: 'Intermediate',
  title: 'Elektron ışını tedavisi',
  lede: 'Elektronlar, enerjiyle belirlenen bir derinliğe kadar yüksek ve oldukça düzgün bir doz verir, ardından keskin biçimde düşer. Pratik kurallar, hasta başında enerji seçmenizi sağlar.',
  figs: ['electron'],
  sections: [
    {h: 'Derin doz özellikleri', t: String.raw`<p>Yüzey dozu yüksektir (%75–95, enerjiyle artar). Kullanışlı derinlik %90 (veya %80) derinliğidir. Bunun ötesinde doz pratik menzil \(R_p\)'ye kadar dik biçimde düşer; ardından düşük bir frenleme ışınımı kuyruğu gelir (birkaç yüzde; yüksek enerjide daha büyük).</p>`},
    {h: 'Pratik kurallar (MeV, suda cm)', t: String.raw`<ul><li>\(R_{90}\approx E/3.2\), \(R_{80}\approx E/2.8\)</li><li>\(R_p\approx E/2\)</li><li>Yüzeydeki ortalama enerji \(\bar E_0=2.33\,R_{50}\)</li><li>En olası enerji \(E_{p,0}=0.22+1.98R_p+0.0025R_p^2\)</li><li>Suda cm başına kaybedilen enerji ≈ 2 MeV</li></ul>`},
    {h: 'Klinik noktalar', t: String.raw`<p>Bolus yüzey dozunu yükseltir ve dozu cilde doğru çeker. İzodoz eğrileri yüzeyin altında yanlara doğru şişer, yüksek değerli izodozlar ise derinde daralır; bu yüzden alan boyutu hedefi aşmalıdır. İnhomojeniteler (kemik, hava) dağılımı kaydırır; eşdeğer kalınlık katsayısı (CET) derinlikleri ölçekler. Küçük alanlarda çıkış büyük ölçüde blok boyutuna, uzatılmış SSD'de ise sanal kaynak konumuna bağlıdır. Elektron ve foton alanlarını birleştirmek sıcak ve soğuk bölgeler oluşturur.</p>`}
  ],
  eqs: [String.raw`R_{90}\approx\frac{E}{3.2},\ R_{80}\approx\frac{E}{2.8},\ R_p\approx\frac{E}{2}`, String.raw`\bar E_0=2.33\,R_{50}`],
  qs: [
    {q: 'Bir hedef 4 cm derinliğe uzanıyor. %80 kuralına göre uygun en düşük elektron enerjisi hangisidir?', o: ['9 MeV', '12 MeV', '16 MeV', '6 MeV'], a: 1, e: 'R80 ≈ E/2.8 → E ≈ 4 × 2.8 = 11.2 MeV; dolayısıyla 12 MeV.'},
    {q: 'Bir elektron ışınının R50 değeri 5.2 cm. Yüzeydeki ortalama enerji yaklaşık nedir?', o: ['12.1 MeV', '10.4 MeV', '15.6 MeV', '8.0 MeV'], a: 0, e: 'Ē0 = 2.33 × 5.2 ≈ 12.1 MeV.'},
    {q: 'Elektron derin dozundaki frenleme ışınımı kuyruğu…', o: ['ışın enerjisiyle artar', '12 MeV\'in üstünde yoktur', 'tüm enerjilerde %20\'nin üstündedir', 'hedeften kaynaklanır'], a: 0, e: 'Saçıcı folyolardan, kolimatörlerden ve hastadan gelen x-ışını kontaminasyonu enerjiyle artar (yaklaşık %1–5).'}
  ]
},
{
  id: 'brachy', part: 'p4', level: 'Intermediate',
  title: 'Brakiterapi kaynakları ve TG-43',
  lede: 'Kaynağa yakın dozda ters kare baskındır. Kaynakları karşılaştırın, bozunmalarını izleyin ve doku zayıflamasının ve saçılmanın düşüşü nasıl değiştirdiğini görün.',
  figs: ['brachy'],
  sections: [
    {h: 'Kaynak şiddeti', t: String.raw`<p>Kaynaklar hava kerma şiddeti \(S_K\) ile belirtilir (U = 1 μGy m² h⁻¹ = 1 cGy cm² h⁻¹); bir standart laboratuvarına izlenebilir, kalibre edilmiş bir kuyu tipi odayla ölçülür. Eski birimler (mg Ra-eş, görünür aktivite) dikkatle dönüştürülmelidir.</p>`},
    {h: 'AAPM TG-43 formalizmi', t: String.raw`<p>
    \[\dot D(r,\theta)=S_K\,\Lambda\,\frac{G_L(r,\theta)}{G_L(r_0,\theta_0)}\,g_L(r)\,F(r,\theta)\]
    \(\Lambda\), \(r_0=1\) cm ve \(\theta_0=90°\)'deki doz hızı sabitidir (cGy h⁻¹ U⁻¹); \(G_L\) çizgi kaynak geometri fonksiyonu (kaynaktan uzakta ≈ \(1/r^2\)); \(g_L(r)\) radyal doz fonksiyonu (sudaki zayıflama ve saçılma); \(F(r,\theta)\) 2B anizotropi fonksiyonudur. Düşük enerjili tohumlarda (I-125, Pd-103) fotoelektrik soğurma önemli olduğu için \(g(r)\) hızla düşer; Ir-192'de ise saçılma birikimi birkaç cm'ye kadar zayıflamayı neredeyse dengeler.</p>`},
    {h: 'HDR, LDR ve kalıcı implantlar', t: String.raw`<p>HDR (> 12 Gy/sa), sonradan yükleme cihazında adım adım ilerleyen tek bir Ir-192 (veya Co-60) kaynağı kullanır. LDR (0.4–2 Gy/sa) ve kalıcı tohum implantları dozu günler ile aylar boyunca verir. Kalıcı implantlar için \(D=\dot D_0\,\tau = 1.44\,\dot D_0 T_{1/2}\)'dir. TG-43U1 ve güncellemeleri uzlaşı verilerini tanımlar; model tabanlı doz hesabı (TG-186) doku heterojenliğini ele alır.</p>`}
  ],
  eqs: [String.raw`\dot D(r,\theta)=S_K\Lambda\frac{G_L(r,\theta)}{G_L(r_0,\theta_0)}g_L(r)F(r,\theta)`, String.raw`D_{perm}=1.44\,\dot D_0\,T_{1/2}`],
  qs: [
    {q: 'Suda radyal doz fonksiyonu en dik düşen kaynak hangisidir?', o: ['Ir-192', 'Co-60', 'I-125', 'Cs-137'], a: 2, e: 'I-125\'in düşük enerjili fotonları (~28 keV) suda güçlü biçimde zayıflar; bu yüzden g(r) hızla düşer.'},
    {q: 'Hava kerma şiddeti birimi U neye eşittir?', o: ['1 μGy m² h⁻¹', '1 mCi', '1 m\'de 1 cGy/sa', '1 mg Ra-eş'], a: 0, e: '1 U = 1 μGy m² h⁻¹ = 1 cGy cm² h⁻¹.'},
    {q: 'Nokta kaynaktan uzaklığı iki katına çıkarmak (yalnızca ters kare) doz hızını kaça düşürür?', o: ['%50', '%25', '%12.5', '%75'], a: 1, e: '(1/2)² = 0.25.'}
  ]
},
{
  id: 'hdr', part: 'p4', level: 'Advanced',
  title: 'HDR bekleme süresi optimizasyonu',
  lede: 'Sonradan yükleme cihazı tek bir kaynağı bir kateter boyunca adım adım ilerletir. Reçete izodozunu aplikatörün etrafında şekillendirmek için bekleme sürelerini elle değiştirin ya da optimize edin.',
  figs: ['hdr'],
  sections: [
    {h: 'Dozu zamanla şekillendirmek', t: String.raw`<p>Adım adım ilerleyen tek bir kaynakta serbest parametreler yalnızca bekleme pozisyonları ve süreleridir. Bir noktadaki doz, tüm beklemeler üzerinden \(t_i\,\dot D_i(r_i)\) toplamıdır. Eşit bekleme süreleri aktif uzunluğun uçlarında çöken bir doz verir; bu yüzden optimizasyon uçtaki bekleme sürelerini artırır (klasik Paris/Manchester bulgusu, artık otomatik).</p>`},
    {h: 'Optimizasyon yöntemleri', t: String.raw`<p>Geometrik optimizasyon beklemeleri diğerlerine uzaklıklarına göre ağırlıklandırır; doz noktası optimizasyonu seçilen noktalardaki dozları uydurur (bu demoda olduğu gibi); hacimsel ters yöntemler (IPSA, HIPO) konturlanmış hacimlerde DVH hedeflerini optimize eder. Bekleme süresi modülasyon kısıtlamaları sıcak noktalar oluşturan çok uzun tekil beklemeleri önler.</p>`},
    {h: 'Serviks brakiterapisi', t: String.raw`<p>GEC-ESTRO görüntü kılavuzlu brakiterapisi dozu HR-CTV'ye (D90) reçete eder; mesane, rektum ve sigmoid için \(D_{2cc}\) sınırları, dış ışın tedavisiyle birlikte EQD2 cinsinden uygulanır. A noktası (tandem boyunca 2 cm superior ve 2 cm lateral) karşılaştırma için referans olmaya devam eder.</p>`}
  ],
  eqs: [String.raw`D(P)=\sum_i t_i\,\dot D_i(r_i)`],
  qs: [
    {q: 'Düz bir kateter boyunca eşit bekleme süreleriyle reçete izodozu…', o: ['uçlara yakın daralır', 'uçlara yakın şişer', 'mükemmel bir silindirdir', 'küreseldir'], a: 0, e: 'Uçlara yakın noktalar daha az sayıda beklemeden doz alır; bu yüzden izodoz aktif uzunluğun uçlarına yakın incelir.'},
    {q: '%100 izodozu daha silindirik yapmak için optimizasyon ne yapar?', o: ['uçtaki bekleme sürelerini artırır', 'uçtaki bekleme sürelerini azaltır', 'kaynağı her yerde daha hızlı hareket ettirir', 'merkezdeki beklemeleri kaldırır'], a: 0, e: 'Uçtaki beklemeler eksik komşuları telafi etmelidir.'},
    {q: 'GEC-ESTRO serviks planlamasında risk organı dozu genellikle nasıl raporlanır?', o: ['D2cc', 'Dmean', 'V20', 'D50%'], a: 0, e: 'Mesane, rektum ve sigmoidin en çok ışınlanan 2 cm³\'ünün aldığı minimum doz.'}
  ]
},
/* ---------------- BÖLÜM 5 ---------------- */
{
  id: 'shielding', part: 'p5', level: 'Intermediate',
  title: 'Zırhlama tasarımı (NCRP 151)',
  lede: 'Primer bir bariyeri iş yükü, kullanım, doluluk ve mesafeye göre boyutlandırın, ardından geçirgenliği beton kalınlığına dönüştürün.',
  figs: ['shield'],
  sections: [
    {h: 'Primer bariyer', t: String.raw`<p>Gereken geçirgenlik \(B=\dfrac{P\,d^2}{W\,U\,T}\)'dir. Burada \(P\) zırhlama tasarım hedefi (NCRP 151'e göre kontrollü alanlar için 0.1 mSv/hafta, kontrolsüz alanlar için 0.02 mSv/hafta), \(d\) hedeften bariyerin 0.3 m ötesindeki noktaya mesafe, \(W\) iş yükü (1 m'de Gy/hafta), \(U\) kullanım faktörü ve \(T\) doluluk faktörüdür. Onda bir değer katmanı sayısı \(n=-\log_{10}B\), kalınlık ise \(t=TVL_1+(n-1)TVL_e\)'dir.</p>`},
    {h: 'Sekonder bariyerler', t: String.raw`<p>Sızıntı (1 m'de kullanışlı ışının %0.1'i ile sınırlı) ve hasta saçılması da zırhlanmalıdır. Saçılma açıya bağlıdır ve daha yumuşaktır. Sızıntı ve saçılma bariyerleri arasındaki fark bir TVL'den azsa kalın olana bir HVL eklenir; daha fazlaysa kalın olan kullanılır. 10 MV'nin üstünde nötronlar hidrojen içeren malzeme (beton, borlu polietilen) ile labirent ve kapı tasarımı gerektirir.</p>`},
    {h: 'Doz sınırları (ICRP 103)', t: String.raw`<ul><li>Mesleki: 5 yıl ortalamasıyla 20 mSv/yıl (herhangi bir yılda 50 mSv'yi aşmamak kaydıyla)</li><li>Halk: 1 mSv/yıl</li><li>Göz merceği (mesleki): 20 mSv/yıl</li><li>Cilt ve el-ayak (mesleki): 500 mSv/yıl</li><li>Gebeliğini bildirmiş bir çalışanın embriyo/fetüsü: gebeliğin kalan süresi için 1 mSv</li></ul><p>Her zaman ulusal mevzuatınızla karşılaştırın.</p>`}
  ],
  eqs: [String.raw`B=\frac{P\,d^2}{W\,U\,T}`, String.raw`n=-\log_{10}B`, String.raw`t=TVL_1+(n-1)\,TVL_e`],
  qs: [
    {q: '1.0 × 10⁻⁵ geçirgenlik için kaç TVL gerekir?', o: ['5', '10', '2.3', '50'], a: 0, e: 'n = −log10(10⁻⁵) = 5.'},
    {q: 'Tam dolu bir ofis için doluluk faktörü T nedir?', o: ['1', '1/5', '1/20', '1/40'], a: 0, e: 'Ofisler, laboratuvarlar ve hemşire istasyonları tam dolu alanlardır: T = 1 (NCRP 151 önerisi).'},
    {q: 'Nötron zırhlaması yaklaşık hangi enerjinin üstünde önem kazanır?', o: ['10 MV', '4 MV', '1.25 MV', '50 kV'], a: 0, e: 'Tedavi kafasındaki yüksek Z\'li malzemelerde fotonötron üretim eşikleri yaklaşık 8–10 MV\'de aşılır.'}
  ]
},
{
  id: 'qa', part: 'p5', level: 'Intermediate',
  title: 'Lineer hızlandırıcı kalite güvencesi (TG-142)',
  lede: 'Bir tolerans tablosu, kalite güvencesi programının omurgasıdır. Sıklığa göre filtreleyin ve ölçümleri toleranslarla karşılaştırın.',
  figs: ['qa'],
  sections: [
    {h: 'Testlerin neden sıklıkları var', t: String.raw`<p>Hızla kayabilecek veya sonuçları ağır olabilecek parametreler (çıkış, lazerler, kapı kilidi) günlük; daha yavaş kaymalar aylık; tam ışın verileri ve kalibrasyon yıllık kontrol edilir. SRS/SBRT için toleranslar daha sıkıdır. TG-142 (2009) klasik kaynaktır; daha yeni raporlar (örn. TG-198 uygulama rehberi, MPPG 8) onu geliştirir ve birçok merkez risk tabanlı (TG-100) yaklaşımları izler.</p>`},
    {h: 'Hastaya özel kalite güvencesi', t: String.raw`<p>IMRT/VMAT planları genellikle dedektör dizisi veya EPID ölçümleri ve gama analiziyle doğrulanır. AAPM TG-218; %10 düşük doz eşiği, mutlak doz, global normalizasyon ile %3/2 mm kriterini, ≥ %95 geçen nokta oranını evrensel tolerans sınırı, ≥ %90'ı ise eylem sınırı olarak önerir.</p>`},
    {h: 'Gama indeksi', t: String.raw`<p>\[\Gamma(\vec r_m,\vec r_c)=\sqrt{\frac{|\vec r_c-\vec r_m|^2}{\Delta d^2}+\frac{(D_c-D_m)^2}{\Delta D^2}},\quad \gamma=\min\Gamma\]
    \(\gamma\le 1\) ise nokta geçer.</p>`}
  ],
  eqs: [String.raw`\gamma(\vec r_m)=\min_{\vec r_c}\sqrt{\frac{\Delta r^2}{\Delta d^2}+\frac{\Delta D^2}{\Delta D_M^2}}`],
  qs: [
    {q: 'TG-142\'de günlük foton çıkış sabitliği toleransı nedir?', o: ['%3', '%1', '%5', '%0.5'], a: 0, e: 'Günlük çıkış sabitliği %3; aylık %2; yıllık kalibrasyon %1\'dir.'},
    {q: 'TG-218\'in önerdiği gama kriterleri hangisidir?', o: ['%3/2 mm, %10 eşik', '%5/5 mm', '%1/1 mm', '%3/3 mm lokal, eşiksiz'], a: 0, e: 'TG-218: %3/2 mm, global normalizasyon, %10 düşük doz eşiği.'},
    {q: '%3/2 mm kriteriyle, doz farkı %2 ve uyuşma mesafesi 1 mm olan bir noktanın γ değeri yaklaşık nedir?', o: ['0.83', '1.20', '0.50', '1.00'], a: 0, e: '√((2/3)² + (1/2)²) = √(0.444 + 0.25) = 0.83.'}
  ]
},
/* ---------------- BÖLÜM 6 ---------------- */
{
  id: 'algorithms', part: 'p6', level: 'Advanced',
  title: 'Doz hesaplama algoritmaları',
  lede: 'Düzeltme tabanlı yöntemlerden Monte Carlo\'ya: her algoritmanın neyi modellediği, neyi kaçırdığı ve hızla ödünleşimi.',
  figs: ['algos'],
  sections: [
    {h: 'Düzeltme tabanlı (a tipi)', t: String.raw`<p>Ölçülmüş su verilerinden (PDD, TMR, profiller) başlar ve ışın boyunca kontur, eğiklik ve yoğunluk için düzeltme yapar (EPL, Batho). Hızlı ve şeffaftır; bağımsız MU kontrolleri için kullanılır. Lateral saçılmadaki ve elektron taşınımındaki değişimleri kaçırır.</p>`},
    {h: 'Kernel tabanlı', t: String.raw`<p>Doz = TERMA'nın bir enerji depolama kerneliyle (Monte Carlo'dan elde edilen nokta kernel) konvolüsyonu. <b>Kalem ışın</b> yöntemleri kernelleri yalnızca tek boyutta ölçekler (a tipi). <b>Konvolüsyon/süperpozisyon</b> ve <b>çökmüş koni</b> (ve kısmen AAA) kernelleri yoğunluğa göre 3B'de ölçekler (b tipi); bu yüzden lateral elektron taşınımını makul ölçüde modeller.</p>
    \[D(\vec r)=\int T(\vec r^{\,\prime})\,K(\vec r-\vec r^{\,\prime})\,d^3r'\]`},
    {h: 'Taşınım tabanlı', t: String.raw`<p><b>Monte Carlo</b> tek tek parçacık geçmişlerini simüle eder; istatistiksel gürültü \(1/\sqrt N\) ile azalır. <b>Izgara tabanlı Boltzmann çözücüleri</b> (örn. Acuros XB) taşınım denklemini deterministik olarak çözer. Her ikisi de ortama doz veya suya doz raporlar; aradaki fark kemikte önemlidir. Akciğerde, arayüzlerde ve küçük alanlarda referans yöntemler bunlardır.</p>`}
  ],
  eqs: [String.raw`D(\vec r)=\int T(\vec r^{\,\prime})\,K(\vec r-\vec r^{\,\prime})\,d^3r'`, String.raw`\sigma_{MC}\propto\frac{1}{\sqrt N}`],
  qs: [
    {q: 'TERMA neyin kısaltmasıdır?', o: ['Birim kütle başına salınan toplam enerji (total energy released per unit mass)', 'Aktarılan elektron ışınımı kütle zayıflaması', 'Maddede toplam elektron menzili', 'Doku eşdeğeri radyasyon ölçümü'], a: 0, e: 'TERMA = primer fotonların birim kütle başına saldığı toplam enerji: μ/ρ × Ψ.'},
    {q: 'Bir Monte Carlo hesabının istatistiksel belirsizliğini yarıya indirmek için geçmiş sayısı nasıl değişmelidir?', o: ['dört katına çıkmalı', 'iki katına çıkmalı', 'yarıya inmeli', 'aynı kalmalı'], a: 0, e: 'σ ∝ 1/√N: σ\'yı yarıya indirmek 4N gerektirir.'},
    {q: 'Akciğerdeki küçük bir alanda en az doğru algoritma sınıfı hangisidir?', o: ['1B kalem ışın', 'Çökmüş koni', 'Monte Carlo', 'Boltzmann çözücü'], a: 0, e: '1B yoğunluk ölçeklemeli kalem ışın yöntemleri lateral elektron taşınımını modellemez ve akciğerde dozu olduğundan yüksek tahmin eder.'}
  ]
},
{
  id: 'imrt', part: 'p6', level: 'Advanced',
  title: 'IMRT ve ters planlama',
  lede: 'Yedi modüle ışın, omuriliği koruyarak dozu içbükey bir hedefin etrafına sarar. Açık konformal alanları ters optimize edilmiş bir planla karşılaştırın ve optimizasyonun çalışmasını izleyin.',
  figs: ['imrt'],
  sections: [
    {h: 'Neden modülasyon', t: String.raw`<p>Düzgün ışınlar içbükey bir doz dağılımı oluşturamaz. Her ışın bağımsız ağırlıklara sahip ışıncıklara bölünürse, ortaya çıkan doz üzerinde bir maliyet fonksiyonu en aza indirilebilir. Tipik amaç fonksiyonu: \(w\ge0\) koşuluyla \(f(\vec w)=\sum_{i\in T}(D_i-D_p)^2+\sum_{j\in OAR}\lambda_j\,\max(0,D_j-D_{lim})^2\). Optimizasyon akı haritaları üretir; yaprak dizileme bunları MLC segmentlerine dönüştürür (step-and-shoot veya kayan pencere).</p>`},
    {h: 'VMAT ve uygulama', t: String.raw`<p>VMAT, sürekli dönüş sırasında yaprak konumlarını, doz hızını ve gantri hızını modüle ederek benzer plan kalitesini daha kısa sürede sağlar. Planlar daha karmaşıktır: açıklık karmaşıklığı, küçük segmentler ve solunum hareketiyle etkileşim dikkat gerektirir; hastaya özel kalite güvencesi rutindir.</p>`},
    {h: 'Ödünleşimler', t: String.raw`<p>Daha iyi konformite; daha fazla MU (daha fazla sızıntı), daha fazla dokuya yayılan düşük doz banyosu ve kurulum hatalarını daha önemli kılan daha dik gradyanlarla birlikte gelir. Çok kriterli optimizasyon ve bilgi tabanlı planlama, hedef kapsaması ile organ koruma arasındaki ödünleşimleri keşfetmeye yardım eder.</p>`}
  ],
  eqs: [String.raw`f(\vec w)=\sum_{i\in T}(D_i-D_p)^2+\sum_{j}\lambda_j\max(0,D_j-D_{lim})^2`, String.raw`D_i=\sum_k A_{ik}w_k`],
  qs: [
    {q: 'Ters planlamada doz etki matrisi A neyi neye bağlar?', o: ['ışıncık ağırlıklarını voksel dozlarına', 'MU\'yu doz hızına', 'BT sayılarını yoğunluğa', 'MLC hızını gantri hızına'], a: 0, e: 'D = A·w: her A_ik elemanı, k ışıncığının birim ağırlığı başına i vokseline düşen dozdur.'},
    {q: 'IMRT\'nin 3B-KRT\'ye göre bilinen bir dezavantajı:', o: ['daha fazla MU ve daha büyük düşük doz hacmi', 'daha kötü konformite', 'risk organlarını koruyamama', 'kalite güvencesi gerektirmemesi'], a: 0, e: 'Modüle planlar daha fazla MU (daha fazla sızıntı) gerektirir ve düşük dozu daha fazla dokuya yayar.'},
    {q: 'VMAT uygulama sırasında neleri değiştirir?', o: ['MLC konumlarını, doz hızını ve gantri hızını', 'yalnızca gantri açısını', 'yalnızca ışın enerjisini', 'SSD\'yi'], a: 0, e: 'VMAT, MLC şeklini, doz hızını ve gantri hızını aynı anda modüle edebilir.'}
  ]
},
{
  id: 'dvh', part: 'p6', level: 'Advanced',
  title: 'Plan değerlendirme: DVH\'ler ve indeksler',
  lede: 'Doz–hacim histogramı 3B bir dozu her yapı için tek bir eğriye sıkıştırır. Plan parametrelerini değiştirin ve klinik plan değerlendirmesinde kullanılan sayıları okuyun.',
  figs: ['dvh', 'srs'],
  sections: [
    {h: 'DVH okumak', t: String.raw`<p>Kümülatif bir DVH, her doz \(D\) için yapının en az \(D\) alan kesrini verir. \(V_x\) en az \(x\) Gy alan hacimdir; \(D_x\) ise en sıcak \(x\)%'nin (veya cc'nin) aldığı minimum dozdur. İdeal bir hedef DVH'si reçete dozunda bir basamaktır; ideal bir risk organı DVH'si eksenlere yapışık durur. DVH'ler uzamsal bilgiyi kaybeder: dozu her zaman kesit kesit inceleyin.</p>`},
    {h: 'İndeksler', t: String.raw`<ul><li>Homojenite indeksi (ICRU 83): \(HI=(D_{2\%}-D_{98\%})/D_{50\%}\) (0 idealdir).</li>
    <li>RTOG konformite indeksi: \(CI=PIV/TV\) (reçete izodoz hacminin hedef hacme oranı).</li>
    <li>Paddick konformite indeksi: \(CI_P=TV_{PIV}^2/(TV\cdot PIV)\) (1 idealdir; hem yetersiz kapsamayı hem de taşmayı cezalandırır).</li>
    <li>Gradyan indeksi: \(GI=PIV_{50\%}/PIV\); düşük değer daha dik bir düşüş demektir (iyi SRS planlarında 3 civarı veya altı tipiktir).</li></ul>`},
    {h: 'Organ kısıtlamaları', t: String.raw`<p>QUANTEC (2010) ve daha sonra HyTEC (hipofraksiyonasyon için) doz–hacim–sonuç verilerini özetler; örneğin konvansiyonel fraksiyonasyonda pnömoni riskini ≲ %20 tutmak için akciğer \(V_{20Gy}\) ≲ %30–35 ve ortalama akciğer dozu ≲ 20 Gy. Kısıtlamalar protokole özgüdür: yerel protokolünüzü kullanın.</p>`}
  ],
  eqs: [String.raw`HI=\frac{D_{2\%}-D_{98\%}}{D_{50\%}}`, String.raw`CI_{Paddick}=\frac{TV_{PIV}^2}{TV\cdot PIV}`, String.raw`GI=\frac{PIV_{50\%}}{PIV}`],
  qs: [
    {q: 'TV = 2.0 cc, PIV = 2.4 cc, TV_PIV = 1.9 cc. Paddick CI nedir?', o: ['0.75', '0.95', '1.20', '0.79'], a: 0, e: 'CI = 1.9² / (2.0 × 2.4) = 3.61 / 4.8 ≈ 0.75.'},
    {q: 'D98% = 57 Gy, D2% = 63 Gy, D50% = 60 Gy. HI nedir?', o: ['0.10', '0.05', '0.95', '6.0'], a: 0, e: '(63 − 57)/60 = 0.10.'},
    {q: 'DVH\'nin önemli bir sınırlılığı:', o: ['dozun nereye düştüğüne dair uzamsal bilgiyi kaybeder', 'risk organı dozlarını gösteremez', 'Monte Carlo gerektirir', 'yalnızca fotonlar için çalışır'], a: 0, e: 'DVH sıcak veya soğuk noktaların nerede olduğunu göstermez; örneğin soğuk bir noktanın GTV içinde olup olmadığını.'}
  ]
},
{
  id: 'protons', part: 'p6', level: 'Advanced',
  title: 'Proton tedavisi',
  lede: 'Protonlar enerjilerinin çoğunu menzillerinin sonunda bırakır. Saf piklerden yayılmış bir Bragg piki oluşturun ve bir foton ışınıyla karşılaştırın.',
  figs: ['proton'],
  sections: [
    {h: 'Bragg piki', t: String.raw`<p>Protonlar yavaşladıkça durdurma gücü artar (kabaca \(S\propto 1/v^2\)); bu yüzden doz menzilin bitiminden hemen önce tepe yapar. Sudaki menzil Bragg–Kleeman kuralına uyar: \(R=\alpha E^p\), \(\alpha\approx0.0022\) cm MeV\(^{-p}\), \(p\approx1.77\); 100 MeV'de yaklaşık 7.6 cm, 150 MeV'de 15.6 cm ve 225 MeV'de 32 cm. Menzil saçılımı (menzilin yaklaşık %1.2'si) piki genişletir; nükleer etkileşimler cm başına protonların yaklaşık %1'ini ortadan kaldırır.</p>`},
    {h: 'SOBP ve uygulama', t: String.raw`<p>Yayılmış Bragg piki (SOBP), azalan menzil ve ağırlıktaki pikleri toplar. Giriş dozu modülasyon genişliğiyle artar. Pasif saçılma; menzil modülatör tekerlekleri, saçıcılar, açıklıklar ve kompansatörler kullanır. Kalem ışın tarama (PBS) noktaları enerji katmanı enerji katmanı boyar ve yoğunluk ayarlı proton tedavisini (IMPT) mümkün kılar.</p>`},
    {h: 'Belirsizlikler ve RBE', t: String.raw`<p>Menzil belirsizliği (BT sayısından durdurma gücüne dönüşüm, anatomik değişiklikler) genellikle menzilin yaklaşık %3.5'i + 1–3 mm'lik marjlar ve dayanıklı (robust) optimizasyonla ele alınır. Klinikte sabit bir RBE değeri olarak 1.1 kullanılır; ancak RBE pikin distal ucuna doğru artar (daha yüksek LET). Dozlar Gy(RBE) cinsinden raporlanır.</p>`}
  ],
  eqs: [String.raw`R=\alpha E^{p},\ \alpha\approx0.0022,\ p\approx1.77`, String.raw`D_{RBE}=1.1\times D_{phys}`],
  qs: [
    {q: 'R = 0.0022 E^1.77 kullanıldığında 150 MeV\'lik bir protonun sudaki menzili yaklaşık nedir?', o: ['15.6 cm', '7.7 cm', '25 cm', '3.3 cm'], a: 0, e: '0.0022 × 150^1.77 ≈ 0.0022 × 7 110 ≈ 15.6 cm.'},
    {q: 'SOBP modülasyon genişliğini artırmak…', o: ['plato bölgesine göre giriş dozunu artırır', 'giriş dozunu azaltır', 'distal düşüşü ortadan kaldırır', 'menzili artırır'], a: 0, e: 'Daha sığ piklerin sayısı arttıkça giriş dozları eklenir: giriş/plato oranı yükselir.'},
    {q: 'Klinik proton RBE değeri geleneksel olarak kaç alınır?', o: ['1.1', '1.0', '1.5', '3.0'], a: 0, e: 'Co-60 fotonlarına göre genel bir RBE değeri olarak 1.1.'}
  ]
},
/* ---------------- BÖLÜM 7 ---------------- */
{
  id: 'lq', part: 'p7', level: 'Introductory',
  title: 'Lineer-kuadratik model, BED ve EQD2',
  lede: 'Fraksiyonlamanın temelini oluşturan, hücre sağkalımına dair kompakt bir model. Şemaları ortak bir ölçekte karşılaştırın.',
  figs: ['lq', 'bed'],
  sections: [
    {h: 'Model', t: String.raw`<p>\(d\) dozundan sonra yaşayan fraksiyon: \(S=e^{-(\alpha d+\beta d^2)}\). Tam onarımla \(n\) eşit fraksiyondan sonra: \(S=e^{-n(\alpha d+\beta d^2)}\). \(\alpha/\beta\) oranı (Gy), lineer ve kuadratik öldürmenin eşit olduğu dozdur: çoğu tümör ve erken yanıt veren doku için yaklaşık 10 Gy, geç yanıt veren dokular için yaklaşık 3 Gy (prostat kanserinde 1.5 Gy civarında olabilir).</p>`},
    {h: 'BED ve EQD2', t: String.raw`<p>\[BED=nd\left(1+\frac{d}{\alpha/\beta}\right),\qquad EQD2=\frac{BED}{1+2/(\alpha/\beta)}\]
    Düşük α/β'lı dokular fraksiyon büyüklüğüne daha duyarlıdır. Bu yüzden büyük fraksiyonlar en çok geç yanıt veren normal dokulara zarar verir; tümörün de düşük α/β'sı yoksa (prostat ve meme kanserinde olduğu düşünülür). Bu, söz konusu kanserlerde ılımlı hipofraksiyonasyonun gerekçesidir.</p>`},
    {h: '5 R', t: String.raw`<p>Onarım (Repair), Yeniden dağılım (Redistribution, hücre döngüsü), Yeniden çoğalma (Repopulation), Yeniden oksijenlenme (Reoxygenation) ve doğal Radyosensitivite. Uzun tedavilerde yeniden çoğalma bazen bir başlama zamanından sonra dozdan bir miktar düşülerek modellenir; LQ modeli fraksiyon başına çok yüksek dozlarda daha az güvenilirdir.</p>`}
  ],
  eqs: [String.raw`S=e^{-n(\alpha d+\beta d^2)}`, String.raw`BED=nd\left(1+\frac{d}{\alpha/\beta}\right)`, String.raw`EQD2=\frac{BED}{1+2/(\alpha/\beta)}`],
  qs: [
    {q: '30 fraksiyonda 60 Gy, α/β = 10 Gy. BED nedir?', o: ['72 Gy', '60 Gy', '100 Gy', '66 Gy'], a: 0, e: 'BED = 60 × (1 + 2/10) = 72 Gy.'},
    {q: 'Geç etkiler için (α/β = 3 Gy) 15 fraksiyonda 40 Gy\'nin EQD2 değeri yaklaşık nedir?', o: ['45.3 Gy', '40 Gy', '50 Gy', '38.1 Gy'], a: 0, e: 'd = 2.67; BED = 40 × (1 + 2.67/3) = 75.6; EQD2 = 75.6/1.667 = 45.3 Gy.'},
    {q: 'Düşük α/β\'lı dokular…', o: ['fraksiyon başına dozdaki değişimlere daha duyarlıdır', 'fraksiyonlamaya duyarsızdır', 'her zaman tümördür', 'erken yanıt verir'], a: 0, e: 'Düşük α/β\'da kuadratik terim daha önemlidir: büyük fraksiyonlar görece daha fazla hasar oluşturur.'}
  ]
},
{
  id: 'tcp', part: 'p7', level: 'Introductory',
  title: 'Terapötik oran: TCP ve NTCP',
  lede: 'Tümör kontrol ve komplikasyon olasılıklarının ikisi de dozla sigmoid biçimde artar. Aralarındaki boşluk terapötik penceredir.',
  figs: ['tcp'],
  sections: [
    {h: 'Doz–yanıt eğrileri', t: String.raw`<p>Lojistik bir model: \(P(D)=1/[1+(D_{50}/D)^{4\gamma_{50}}]\). Burada \(D_{50}\) %50 yanıt için gereken doz, \(\gamma_{50}\) ise normalize eğimdir (%50 yanıtta, dozdaki %1'lik değişim başına yanıttaki yüzde puan değişimi). Dik eğriler (γ₅₀ = 2–4), birkaç yüzdelik doz hatasının sonuçta büyük fark yaratması demektir; genel doz doğruluğu hedefinin %5 olmasının nedeni budur.</p>`},
    {h: 'NTCP modelleri', t: String.raw`<p>Lyman–Kutcher–Burman modeli, hacim parametresi \(n\) ile genelleştirilmiş EUD kullanır: \(gEUD=(\sum v_iD_i^{1/n})^n\). Seri organlar (omurilik) için küçük \(n\), paralel organlar (akciğer, karaciğer) için büyük \(n\) (1'e yakın, ortalama doz).</p>`},
    {h: 'Terapötik oran', t: String.raw`<p>Komplikasyonsuz kontrol olasılığı \(P_+=TCP\,(1-NTCP)\) optimal bir dozda tepe yapar. Daha iyi fiziksel doz dağılımları NTCP eğrisini sağa kaydırarak pencereyi genişletir.</p>`}
  ],
  eqs: [String.raw`P(D)=\frac{1}{1+(D_{50}/D)^{4\gamma_{50}}}`, String.raw`gEUD=\left(\sum_i v_iD_i^{1/n}\right)^n`, String.raw`P_+=TCP\,(1-NTCP)`],
  qs: [
    {q: 'γ50 = 3 iken D50 civarında dozun %2 azaltılması yanıt olasılığını yaklaşık ne kadar düşürür?', o: ['6 yüzde puan', '2 yüzde puan', '3 yüzde puan', '0.6 yüzde puan'], a: 0, e: 'γ50, dozdaki %1\'lik değişim başına yanıttaki (%) değişimdir: 3 × 2 = 6 yüzde puan.'},
    {q: 'LKB modelinde omurilik gibi seri bir organın…', o: ['küçük bir hacim parametresi n\'si vardır', 'n değeri 1\'e yakındır', 'maksimum doza bağımlılığı yoktur', 'tanım gereği büyük bir D50\'si vardır'], a: 0, e: 'Küçük n, gEUD\'nin maksimum doza yaklaşması demektir: seri davranış.'},
    {q: 'Doz konformitesini iyileştirmek öncelikle…', o: ['NTCP eğrisini daha yüksek reçete dozlarına kaydırır', 'TCP eğrisini daha düşük dozlara kaydırır', 'tümörün α/β değerini değiştirir', 'marj ihtiyacını ortadan kaldırır'], a: 0, e: 'Yüksek doz bölgesinde daha az normal doku olması, komplikasyonların daha yüksek reçete dozlarında ortaya çıkması demektir.'}
  ]
}
];
