// Course content: parts, modules, text, key equations and questions.
// Math uses KaTeX delimiters \( \) and \[ \].
window.RT_PARTS = [
  {id: 'p1', title: 'Foundations'},
  {id: 'p2', title: 'Photon beam dosimetry'},
  {id: 'p3', title: 'Treatment planning'},
  {id: 'p4', title: 'Electrons and brachytherapy'},
  {id: 'p5', title: 'Safety and quality'},
  {id: 'p6', title: 'Advanced techniques'},
  {id: 'p7', title: 'Radiobiology essentials'}
];

window.RT_MODULES = [
/* ---------------- PART 1 ---------------- */
{
  id: 'decay', part: 'p1', level: 'Introductory',
  title: 'Radioactive decay and equilibrium',
  lede: 'Every brachytherapy source, cobalt unit and calibration check source follows the same exponential law. When a parent feeds a radioactive daughter, the two activities can lock together.',
  figs: ['decay'],
  sections: [
    {h: 'The decay law', t: String.raw`<p>The number of undecayed nuclei falls exponentially: \(N(t)=N_0e^{-\lambda t}\). Activity is \(A=\lambda N\), so it falls the same way. The half-life \(T_{1/2}=\ln 2/\lambda\) and the mean life \(\tau = 1/\lambda = 1.44\,T_{1/2}\). The mean life matters in brachytherapy: a permanent implant delivers its total dose as if the initial dose rate lasted for \(1.44\,T_{1/2}\).</p>`},
    {h: 'Parent and daughter', t: String.raw`<p>If a parent (\(\lambda_1\)) decays to a radioactive daughter (\(\lambda_2\)), the daughter activity starting from zero is
    \[A_2(t)=A_1(0)\,\frac{\lambda_2}{\lambda_2-\lambda_1}\left(e^{-\lambda_1 t}-e^{-\lambda_2 t}\right)\]
    The daughter activity peaks at \(t_{max}=\ln(\lambda_2/\lambda_1)/(\lambda_2-\lambda_1)\).</p>
    <ul><li><b>Transient equilibrium</b> (parent half-life somewhat longer than daughter's, e.g. Mo-99 → Tc-99m): after a few daughter half-lives the ratio settles at \(A_2/A_1=\lambda_2/(\lambda_2-\lambda_1)\), slightly above 1. The daughter decays with the parent's half-life.</li>
    <li><b>Secular equilibrium</b> (parent much longer lived, e.g. Ra-226 → Rn-222, Sr-90 → Y-90): the activities become equal.</li>
    <li><b>No equilibrium</b> (parent shorter lived): the parent disappears and only the daughter's own decay remains.</li></ul>`},
    {h: 'Decay modes you need', t: String.raw`<p>β⁻ decay (Co-60, Cs-137, Ir-192 mostly, Sr-90), β⁺ decay and electron capture (I-125, Pd-103), and α decay (Ra-226). Electron capture and internal conversion leave vacancies that emit characteristic x-rays and Auger electrons, which is why I-125 and Pd-103 emit low-energy (20–35 keV) photons.</p>`}
  ],
  eqs: [String.raw`A=A_0e^{-0.693\,t/T_{1/2}}`, String.raw`\tau=1.44\,T_{1/2}`, String.raw`t_{max}=\frac{\ln(\lambda_2/\lambda_1)}{\lambda_2-\lambda_1}`],
  qs: [
    {q: 'An Ir-192 HDR source (T½ = 73.8 d) is installed at 370 GBq. What is its activity after 30 days?', o: ['about 280 GBq', 'about 320 GBq', 'about 225 GBq', 'about 185 GBq'], a: 0, e: '370 × exp(−0.693 × 30/73.8) = 370 × 0.754 ≈ 279 GBq.'},
    {q: 'In transient equilibrium the daughter activity eventually…', o: ['equals the parent activity exactly', 'exceeds the parent activity by the factor λ2/(λ2−λ1)', 'decays with its own half-life', 'becomes constant'], a: 1, e: 'In transient equilibrium the ratio A2/A1 = λ2/(λ2−λ1) > 1, and both decay with the parent half-life (ignoring branching).'},
    {q: 'A permanent I-125 implant (T½ = 59.4 d) has an initial dose rate of 7 cGy/h. Total dose delivered?', o: ['about 100 Gy', 'about 144 Gy', 'about 70 Gy', 'about 200 Gy'], a: 1, e: 'D = Ḋ0 × 1.44 × T½ = 7 cGy/h × 1.44 × 59.4 × 24 h ≈ 14 370 cGy ≈ 144 Gy.'}
  ]
},
{
  id: 'xray', part: 'p1', level: 'Introductory',
  title: 'Production of x-rays',
  lede: 'Electrons slowing down in a high-Z target give a continuous bremsstrahlung spectrum, with characteristic lines on top. Filtration removes the soft end and hardens the beam.',
  figs: ['spectrum'],
  sections: [
    {h: 'Bremsstrahlung', t: String.raw`<p>An electron deflected by the nuclear field radiates. The maximum photon energy equals the electron kinetic energy (the Duane–Hunt limit), so a 100 kVp tube gives photons up to 100 keV. Unfiltered, the energy fluence spectrum falls roughly linearly with energy (Kramers): \(\Psi(E)\propto Z\,(E_0-E)\). The ratio of radiative to collisional energy loss is about \(ZE/800\) (E in MeV), so only around 1% of a diagnostic tube's energy becomes x-rays, while at megavoltage most of it does.</p>`},
    {h: 'Characteristic radiation', t: String.raw`<p>If the electron ejects a K-shell electron of tungsten (binding energy 69.5 keV), the vacancy fills with emission of K-lines (Kα ≈ 59 keV, Kβ ≈ 67 keV). These appear only above the K-edge. At megavoltage energies the characteristic lines are a negligible part of the beam.</p>`},
    {h: 'Angular distribution and filtration', t: String.raw`<p>At low energies bremsstrahlung is emitted broadly (hence the reflection target in kV tubes). At megavoltage it is strongly forward-peaked, so linacs use a transmission target and a flattening filter. Added filtration (Al, Cu, Sn) removes low-energy photons preferentially: mean energy and half-value layer rise, intensity falls. Beam quality in the kV range is quoted as HVL; at megavoltage as \(\%dd(10)_x\) (TG-51) or \(TPR_{20,10}\) (TRS-398).</p>`}
  ],
  eqs: [String.raw`E_{max}=e\,V_{peak}`, String.raw`\frac{(dE/dx)_{rad}}{(dE/dx)_{col}}\approx\frac{ZE}{800}`],
  qs: [
    {q: 'Adding aluminium filtration to a 100 kVp beam will…', o: ['raise the maximum photon energy', 'raise the mean energy and the HVL', 'add new characteristic lines', 'increase the output'], a: 1, e: 'Filtration removes low-energy photons. The endpoint (set by kVp) is unchanged; mean energy and HVL increase while output falls.'},
    {q: 'Why does a 6 MV linac use a transmission target?', o: ['Megavoltage bremsstrahlung is forward-peaked', 'To produce characteristic lines', 'To absorb neutrons', 'To reduce the focal spot temperature only'], a: 0, e: 'At MV energies the bremsstrahlung is emitted mostly in the electron direction, so photons are taken from the far side of a thin target.'},
    {q: 'Tungsten K-lines appear in a spectrum only when…', o: ['filtration exceeds 2 mm Al', 'the tube voltage exceeds the K-shell binding energy (69.5 kV)', 'the current exceeds 100 mA', 'a rotating anode is used'], a: 1, e: 'The incident electrons must be able to eject K-shell electrons, so kVp must exceed 69.5 kV.'}
  ]
},
{
  id: 'linac', part: 'p1', level: 'Introductory',
  title: 'The medical linear accelerator',
  lede: 'Follow the electron from the gun to the patient. Select any component of the treatment head to see what it does, and switch between photon and electron mode.',
  figs: ['linac'],
  sections: [
    {h: 'Acceleration', t: String.raw`<p>A modulator delivers high-voltage pulses to the RF source: a magnetron (lower-energy machines) or a klystron amplifier (higher energies). Microwaves at about 3 GHz (S-band) are fed through a waveguide to the accelerating structure. Electrons from the gun ride the microwave field and reach a few to about 20 MeV. Standing-wave structures are shorter (side-coupled cavities); travelling-wave structures are longer and need an RF load at the end.</p>`},
    {h: 'Bending and the head', t: String.raw`<p>A 270° achromatic bending magnet turns the beam toward the patient and brings electrons of slightly different energy back to the same spot. In photon mode the beam strikes a target; the primary collimator defines the maximum cone; a flattening filter (thick at the centre) makes the profile flat at a reference depth. Flattening-filter-free (FFF) beams remove it for higher dose rate and lower head scatter. Dual sealed monitor chambers measure dose (monitor units), flatness and symmetry. Jaws and the multileaf collimator (MLC) shape the field.</p>`},
    {h: 'Electron mode', t: String.raw`<p>The target is retracted and dual scattering foils spread the narrow pencil beam. Beam current is much lower. An applicator (cone) collimates the field close to the skin because electrons scatter strongly in air; custom cut-outs shape the field.</p>`}
  ],
  eqs: [String.raw`1\,\text{MU} \equiv 1\,\text{cGy at } d_{max},\ 10\times10\,\text{cm}^2,\ \text{reference SSD/SAD (typical)}`],
  qs: [
    {q: 'Which component is removed from the beam path in electron mode?', o: ['Monitor chamber', 'Target and flattening filter', 'Bending magnet', 'Jaws'], a: 1, e: 'In electron mode the x-ray target and flattening filter are moved out and scattering foils are moved in.'},
    {q: 'What is the main purpose of the achromatic 270° bending magnet?', o: ['To filter low-energy photons', 'To bring electrons of different energies to the same focal spot', 'To produce microwaves', 'To steer the MLC'], a: 1, e: 'An achromatic magnet focuses electrons with a spread of energies back onto one spot, keeping the focal spot small and stable.'},
    {q: 'A klystron differs from a magnetron in that it…', o: ['is an amplifier of RF, not an oscillator', 'produces electrons for acceleration', 'works only at low energy', 'needs no modulator'], a: 0, e: 'A klystron amplifies low-power RF from an oscillator; a magnetron generates RF itself.'}
  ]
},
{
  id: 'interactions', part: 'p1', level: 'Introductory',
  title: 'Photon interactions with matter',
  lede: 'Which interaction dominates depends on photon energy and on the atomic number of the absorber. That single map explains why megavoltage beams spare bone and why lead shields work.',
  figs: ['attenuation', 'dominance', 'compton'],
  sections: [
    {h: 'Attenuation', t: String.raw`<p>A narrow beam is attenuated exponentially, \(I=I_0e^{-\mu x}\). The linear attenuation coefficient \(\mu\) is the sum of the photoelectric (\(\tau\)), coherent (\(\sigma_{coh}\)), Compton (\(\sigma_C\)) and pair-production (\(\kappa\)) coefficients. The mass coefficient \(\mu/\rho\) removes the density dependence. Half-value layer \(HVL=0.693/\mu\); tenth-value layer \(TVL=2.303/\mu\). In a broad beam, scattered photons reach the detector, so transmission is higher; this is written with a build-up factor \(B\): \(I=B\,I_0e^{-\mu x}\).</p>`},
    {h: 'The three main processes', t: String.raw`<ul><li><b>Photoelectric effect</b>: the photon is absorbed by a bound (mostly K-shell) electron. \(\tau/\rho \propto Z^3/E^3\). It dominates at low energy and high Z, giving bone/soft-tissue contrast in kV imaging and absorption edges.</li>
    <li><b>Compton scattering</b>: the photon scatters from a loosely bound electron. Per gram it is almost independent of Z (it depends on electrons per gram, nearly constant except for hydrogen). It dominates in tissue from about 30 keV to 25 MeV, so megavoltage dose is nearly density-scaled and bone does not absorb excess dose.</li>
    <li><b>Pair production</b>: in the nuclear field a photon above 1.022 MeV becomes an electron and positron. \(\kappa/\rho\propto Z\) and grows with energy. Triplet production (in the field of an electron) needs 2.044 MeV.</li></ul>`},
    {h: 'Compton kinematics', t: String.raw`<p>With \(\alpha=h\nu/m_0c^2\), the scattered photon has \(h\nu'=h\nu/[1+\alpha(1-\cos\theta)]\). Two limits are worth remembering: a photon scattered through 90° has at most 0.511 MeV, and a backscattered photon (180°) at most 0.255 MeV, whatever the incident energy. This is why scattered radiation for shielding is relatively soft.</p>`},
    {h: 'Energy transfer and absorption', t: String.raw`<p>The energy transfer coefficient \(\mu_{tr}=\mu\,\bar E_{tr}/h\nu\) gives the energy handed to charged particles; the energy absorption coefficient \(\mu_{en}=\mu_{tr}(1-g)\) subtracts the fraction \(g\) re-radiated as bremsstrahlung. In water \(g\) is small at therapy energies.</p>`}
  ],
  eqs: [String.raw`I=I_0e^{-\mu x}`, String.raw`HVL=\frac{0.693}{\mu}`, String.raw`h\nu'=\frac{h\nu}{1+\alpha(1-\cos\theta)}`, String.raw`\mu_{en}=\mu_{tr}(1-g)`],
  qs: [
    {q: 'In soft tissue at 6 MV, the dominant interaction is…', o: ['Photoelectric', 'Compton scattering', 'Pair production', 'Coherent scattering'], a: 1, e: 'For Z ≈ 7.4, Compton scattering dominates from roughly 30 keV to about 25 MeV.'},
    {q: 'The maximum energy of a photon scattered at 90° is…', o: ['0.255 MeV', '0.511 MeV', '1.022 MeV', 'equal to the incident energy'], a: 1, e: 'At θ = 90°, hν′ = hν/(1+α); as hν → ∞, hν′ → m0c² = 0.511 MeV.'},
    {q: 'A material has μ = 0.0693 cm⁻¹. How many HVLs is 30 cm of it?', o: ['2', '3', '4.3', '30'], a: 1, e: 'HVL = 0.693/0.0693 = 10 cm, so 30 cm is 3 HVLs (transmission 1/8).'},
    {q: 'The photoelectric mass attenuation coefficient varies approximately as…', o: ['Z/E', 'Z³/E³', 'independent of Z', 'Z·E'], a: 1, e: 'τ/ρ ∝ Z³/E³ (roughly), which is why it dominates for high Z and low energy.'}
  ]
},
{
  id: 'kerma', part: 'p1', level: 'Intermediate',
  title: 'Kerma, absorbed dose and equilibrium',
  lede: 'Photons hand energy to electrons at one point; the electrons deposit it further downstream. The gap between the two is the build-up region.',
  figs: ['kerma'],
  sections: [
    {h: 'Quantities', t: String.raw`<p><b>Exposure</b> \(X=dQ/dm\) in air (C/kg), defined for photons below about 3 MeV. <b>Kerma</b> \(K=dE_{tr}/dm\) is energy transferred to charged particles per unit mass; it splits into collision kerma \(K_{col}=\Psi\,(\mu_{en}/\rho)\) and radiative kerma. <b>Absorbed dose</b> \(D=d\bar\varepsilon/dm\) is energy imparted per unit mass (Gy = J/kg). In air, \(K_{col}=X\,(W/e)_{air}\) with \(W/e = 33.97\) J/C.</p>`},
    {h: 'Charged particle equilibrium', t: String.raw`<p>Under charged particle equilibrium (CPE), as much electron energy enters a small volume as leaves it, so \(D=K_{col}\). Near the surface, electrons set in motion upstream are missing: dose builds up while kerma is highest at the surface. Deeper, attenuation of photons means the electrons arriving come from slightly upstream where the fluence was higher, so dose exceeds collision kerma by a constant factor \(\beta>1\): this is <b>transient</b> CPE. Dose and kerma cross near \(d_{max}\).</p>`},
    {h: 'Cavity theory', t: String.raw`<p>Detectors measure dose to their own sensitive medium. Bragg–Gray theory relates dose in a small gas cavity to dose in the surrounding medium: \(D_{med}=D_{gas}\,(\bar S/\rho)^{med}_{gas}\), valid when the cavity does not disturb the electron fluence. Spencer–Attix extends it with a cut-off energy \(\Delta\) for delta rays. For large detectors (compared with electron ranges) the ratio of mass energy absorption coefficients applies instead (Burlin theory bridges the two).</p>`}
  ],
  eqs: [String.raw`K_{col}=\Psi\left(\frac{\mu_{en}}{\rho}\right)`, String.raw`D=\beta\,K_{col}\ \ (\text{TCPE})`, String.raw`D_{med}=D_{gas}\left(\frac{\bar S}{\rho}\right)^{med}_{gas}`],
  qs: [
    {q: 'Beyond dmax in a megavoltage beam, absorbed dose compared with collision kerma is…', o: ['slightly higher (β > 1)', 'exactly equal', 'slightly lower', 'zero'], a: 0, e: 'Under transient CPE, D = βKcol with β slightly greater than 1, because electrons come from upstream where photon fluence was larger.'},
    {q: 'Bragg–Gray theory requires that the cavity…', o: ['is larger than the electron range', 'does not perturb the charged particle fluence', 'is made of air', 'is in CPE with photons only'], a: 1, e: 'The cavity must be small enough not to disturb the electron fluence, and dose in it must come from electrons crossing it.'},
    {q: 'Collision kerma in air from an exposure of 1 R (2.58×10⁻⁴ C/kg) is about…', o: ['8.76 mGy', '1 mGy', '33.97 mGy', '0.876 mGy'], a: 0, e: 'Kcol = X × W/e = 2.58×10⁻⁴ × 33.97 = 8.76×10⁻³ Gy.'}
  ]
},
{
  id: 'calibration', part: 'p1', level: 'Intermediate',
  title: 'Reference dosimetry (TG-51 and TRS-398)',
  lede: 'Absolute output calibration turns an ion chamber reading into dose to water. Work through a full TG-51 style calculation with realistic numbers.',
  figs: ['tg51'],
  sections: [
    {h: 'The formalism', t: String.raw`<p>Both AAPM TG-51 and IAEA TRS-398 use a chamber calibrated in terms of absorbed dose to water in a Co-60 beam, \(N_{D,w}^{60Co}\), and a beam quality conversion factor \(k_Q\):
    \[D_w^Q = M\,k_Q\,N_{D,w}^{60Co}\]
    The corrected reading is \(M = P_{ion}\,P_{TP}\,P_{elec}\,P_{pol}\,M_{raw}\).</p>`},
    {h: 'Corrections', t: String.raw`<ul><li>\(P_{TP}=\dfrac{273.2+T}{273.2+22}\cdot\dfrac{101.33}{P}\) (TG-51 reference 22 °C; TRS-398 uses 20 °C). Air density in the vented chamber changes the mass of gas.</li>
    <li>\(P_{ion}\) corrects for recombination, from readings at two voltages. For pulsed beams \(P_{ion}=\dfrac{1-V_H/V_L}{M_{raw}^H/M_{raw}^L-V_H/V_L}\).</li>
    <li>\(P_{pol}\) averages readings at both polarities; \(P_{elec}\) is the electrometer calibration factor.</li></ul>`},
    {h: 'Beam quality and set-up', t: String.raw`<p>TG-51 specifies photon quality by \(\%dd(10)_x\), the photon-only percent depth dose at 10 cm (10×10 field, SSD 100 cm), measured with 1 mm lead foil for energies at or above 10 MV to remove electron contamination. TRS-398 uses \(TPR_{20,10}\). Reference depth is 10 cm for photons. For electrons, quality is \(R_{50}\) and reference depth \(d_{ref}=0.6R_{50}-0.1\) cm. An updated photon addendum to TG-51 tightens chamber specifications and \(k_Q\) values. Dose at \(d_{max}\) is then obtained by dividing by the PDD (SSD set-up) or TMR (SAD set-up).</p>`}
  ],
  eqs: [String.raw`D_w^Q = M\,k_Q\,N_{D,w}^{60Co}`, String.raw`P_{TP}=\frac{273.2+T}{295.2}\cdot\frac{101.33}{P}`, String.raw`d_{ref}^{e^-}=0.6R_{50}-0.1\ \text{cm}`],
  qs: [
    {q: 'The temperature in the phantom is 24 °C and pressure 99.0 kPa. P_TP is about…', o: ['1.030', '0.970', '1.000', '1.007'], a: 0, e: 'P_TP = (297.2/295.2) × (101.33/99.0) = 1.0068 × 1.0235 ≈ 1.030.'},
    {q: 'Why is a lead foil used when measuring %dd(10)x for 10 MV and above?', o: ['To harden the beam', 'To remove contaminant electrons from the head', 'To increase the reading', 'To shield the chamber stem'], a: 1, e: 'Electron contamination raises the measured %dd; the foil removes it so the photon component %dd(10)x can be derived.'},
    {q: 'For an electron beam with R50 = 5.0 cm, the TG-51 reference depth is…', o: ['2.9 cm', '3.0 cm', '5.0 cm', '1.5 cm'], a: 0, e: 'dref = 0.6 × 5.0 − 0.1 = 2.9 cm.'}
  ]
},
/* ---------------- PART 2 ---------------- */
{
  id: 'pdd', part: 'p2', level: 'Introductory',
  title: 'Percentage depth dose',
  lede: 'Depth dose depends on energy, field size, depth and source-to-surface distance. Change each and watch dmax, the fall-off and the inverse-square effect.',
  figs: ['pdd'],
  sections: [
    {h: 'Definition', t: String.raw`<p>\(PDD(d,A,f,h\nu)=100\cdot D_d/D_{d_{max}}\) on the central axis, for field size \(A\) at the surface and SSD \(f\). Beyond \(d_{max}\) PDD falls because of attenuation and inverse square; scatter from larger fields partly compensates.</p>`},
    {h: 'What changes it', t: String.raw`<ul><li><b>Energy</b>: higher energy moves \(d_{max}\) deeper (Co-60 0.5 cm, 6 MV ≈ 1.5 cm, 10 MV ≈ 2.5 cm, 18 MV ≈ 3.2 cm) and makes the beam more penetrating, with lower surface dose (skin sparing).</li>
    <li><b>Field size</b>: larger fields add phantom scatter, raising PDD at depth. The effect is larger for lower energies.</li>
    <li><b>SSD</b>: a longer SSD raises PDD because the relative inverse-square fall-off across the patient is smaller.</li></ul>`},
    {h: 'Mayneord F factor', t: String.raw`<p>To convert PDD measured at SSD \(f_1\) to \(f_2\) (same field size at the surface), multiply by
    \[F=\left(\frac{f_2+d_m}{f_1+d_m}\right)^2\left(\frac{f_1+d}{f_2+d}\right)^2\]
    It accounts only for inverse square and tends to overestimate the change for large fields and depths, where scatter changes too.</p>`},
    {h: 'Equivalent square', t: String.raw`<p>A rectangular field \(a\times b\) has approximately the same central-axis scatter as a square of side \(4A/P=2ab/(a+b)\). For irregular fields, Clarkson integration sums scatter from sectors.</p>`}
  ],
  eqs: [String.raw`PDD=100\,\frac{D_d}{D_{d_{max}}}`, String.raw`F=\left(\frac{f_2+d_m}{f_1+d_m}\right)^2\left(\frac{f_1+d}{f_2+d}\right)^2`, String.raw`s_{eq}=\frac{4A}{P}=\frac{2ab}{a+b}`],
  qs: [
    {q: 'Increasing SSD from 100 to 120 cm (same field at the surface) will make the PDD at 10 cm…', o: ['higher', 'lower', 'unchanged', 'equal to the TMR'], a: 0, e: 'At longer SSD the relative inverse-square fall-off between dmax and depth is smaller, so PDD increases (Mayneord F > 1).'},
    {q: 'The equivalent square of a 6 × 24 cm field is…', o: ['15 cm', '9.6 cm', '12 cm', '18 cm'], a: 1, e: '2ab/(a+b) = 2 × 6 × 24 / 30 = 9.6 cm.'},
    {q: 'Which energy has the deepest dmax?', o: ['Co-60', '6 MV', '10 MV', '18 MV'], a: 3, e: 'dmax increases with energy because secondary electrons travel further: about 3–3.5 cm for 18 MV.'}
  ]
},
{
  id: 'tmr', part: 'p2', level: 'Intermediate',
  title: 'TAR, TMR and isocentric set-ups',
  lede: 'In isocentric treatments the source-to-axis distance is fixed and depth varies. Ratios defined at a fixed point remove the inverse-square term from the tables.',
  figs: ['tmr'],
  sections: [
    {h: 'Definitions', t: String.raw`<p><b>TAR</b> \(=D_d/D_{fs}\): dose at depth over dose in free space at the same point (useful for Co-60, awkward at MV because of the build-up cap). <b>TPR</b> \(=D_d/D_{d_0}\): dose at depth over dose at a reference depth at the same point. <b>TMR</b> is a TPR with reference depth \(d_{max}\). All are essentially independent of SSD because the point is fixed; field size is defined at the depth of the point.</p>`},
    {h: 'Relationship with PDD', t: String.raw`<p>\[TMR(d,r_d)=\frac{PDD(d,r,f)}{100}\left(\frac{f+d}{f+d_m}\right)^2\frac{S_p(r_{d_m})}{S_p(r_d)}\]
    where \(r_d=r(f+d)/f\) is the field size projected to depth. The inverse-square term is why TMR is always larger than the PDD at the same depth.</p>`},
    {h: 'Scatter factors', t: String.raw`<p>Total scatter factor \(S_{c,p}=S_c\times S_p\). Collimator (head) scatter \(S_c\) is measured in air with a mini-phantom and depends on the collimator setting; phantom scatter \(S_p\) depends on the irradiated field size in the patient. Scatter–air ratios (SAR = TAR(r) − TAR(0)) are used in Clarkson integration for irregular fields.</p>`}
  ],
  eqs: [String.raw`TMR(d,r_d)=\frac{PDD}{100}\left(\frac{f+d}{f+d_m}\right)^2\frac{S_p(r_{d_m})}{S_p(r_d)}`, String.raw`S_{c,p}=S_c\,S_p`],
  qs: [
    {q: 'TMR is preferred over TAR at megavoltage energies because…', o: ['free-space dose needs an impractically large build-up cap', 'TMR depends on SSD', 'TAR ignores scatter', 'TMR includes inverse square'], a: 0, e: 'Measuring dose in free space at high energies needs a build-up cap thick enough for CPE, which perturbs the beam.'},
    {q: 'At the same depth and field size, TMR compared with PDD/100 is…', o: ['larger', 'smaller', 'identical', 'unrelated'], a: 0, e: 'PDD includes the inverse-square fall-off between dmax and d, which TMR does not.'},
    {q: 'Collimator scatter factor Sc is measured…', o: ['in a large water phantom', 'in air with a mini-phantom or build-up cap', 'at 10 cm depth with SSD 100', 'with film'], a: 1, e: 'Sc isolates head scatter, so phantom scatter must be removed: measure in air with a mini-phantom.'}
  ]
},
{
  id: 'profiles', part: 'p2', level: 'Intermediate',
  title: 'Beam profiles, penumbra and FFF',
  lede: 'Off-axis dose shows the penumbra, the flatness of the field and the effect of removing the flattening filter.',
  figs: ['profile'],
  sections: [
    {h: 'Penumbra', t: String.raw`<p>The penumbra is usually quoted as the 80%–20% distance. It has a geometric part (source size \(s\): \(p=s\,(SSD+d-SDD)/SDD\), with SDD the source-to-diaphragm distance), a transmission part through the collimator edge, and a scatter part from lateral electron and photon transport, which grows with depth. Co-60 has a much larger geometric penumbra than a linac because its source is 1–2 cm across.</p>`},
    {h: 'Flatness and symmetry', t: String.raw`<p>Flatness is commonly \(F=100\,(D_{max}-D_{min})/(D_{max}+D_{min})\) within the central 80% of the field. Symmetry compares points symmetric about the axis. Flattened beams are designed to be flat at about 10 cm depth, so they show "horns" near \(d_{max}\) and become rounder at depth because the off-axis spectrum is softer.</p>`},
    {h: 'Flattening filter free', t: String.raw`<p>FFF beams are peaked at the centre, give 2–4 times the dose rate, less head scatter and less out-of-field dose, and a slightly softer spectrum on axis. They suit SRS/SBRT and small fields. Flatness is not meaningful for FFF; unflatness and peak position are used instead.</p>`}
  ],
  eqs: [String.raw`p_{geom}=s\,\frac{SSD+d-SDD}{SDD}`, String.raw`F=100\,\frac{D_{max}-D_{min}}{D_{max}+D_{min}}`],
  qs: [
    {q: 'A Co-60 source 2 cm in diameter, SSD 80 cm, SDD 50 cm. Geometric penumbra at 5 cm depth?', o: ['1.4 cm', '0.7 cm', '2.0 cm', '3.4 cm'], a: 0, e: 'p = 2 × (80 + 5 − 50)/50 = 2 × 35/50 = 1.4 cm.'},
    {q: 'Horns in a flattened beam are most prominent…', o: ['near dmax', 'at 20 cm depth', 'only in electron beams', 'at the field edge only for FFF'], a: 0, e: 'The flattening filter over-compensates at shallow depth, so horns appear near dmax and fade with depth.'},
    {q: 'A main advantage of FFF beams is…', o: ['higher dose rate and less head scatter', 'better flatness', 'deeper penetration', 'larger maximum field size'], a: 0, e: 'Without the filter the photon fluence on axis rises several-fold and head scatter falls.'}
  ]
},
{
  id: 'mu', part: 'p2', level: 'Intermediate',
  title: 'Monitor unit calculation',
  lede: 'A hand calculation is the independent check on every plan. Choose SSD or SAD set-up and follow each factor.',
  figs: ['mucalc'],
  sections: [
    {h: 'SSD set-up', t: String.raw`<p>\[MU=\frac{D}{\dot D_0\;S_c(r_c)\;S_p(r)\;\tfrac{PDD(d,r,f)}{100}\;WF\;TF\;(\text{ISL if } f\ne f_{cal})}\]
    \(\dot D_0\) is the reference output (cGy/MU at \(d_{max}\), 10×10, calibration SSD). \(S_c\) uses the collimator setting; \(S_p\) the field size on the patient surface.</p>`},
    {h: 'SAD set-up', t: String.raw`<p>\[MU=\frac{D}{\dot D_0\;S_c(r_c)\;S_p(r_d)\;TMR(d,r_d)\;WF\;TF\;\left(\tfrac{SCD}{SAD}\right)^2}\]
    If the machine is calibrated at SSD 100 cm at \(d_{max}\), the calibration point is at \(100+d_{max}\) cm, so dose at an isocentre at 100 cm is higher by \(((100+d_{max})/100)^2\).</p>`},
    {h: 'Good practice', t: String.raw`<p>Independent checks typically agree with the planning system within a few percent (larger tolerances for heterogeneous or highly modulated plans; see AAPM TG-114 and TG-219). Typical sources of disagreement: inhomogeneity correction, off-axis points, small fields, wedges and blocks.</p>`}
  ],
  eqs: [String.raw`MU_{SSD}=\frac{D}{\dot D_0\,S_c\,S_p\,PDD/100\,WF\,TF}`, String.raw`MU_{SAD}=\frac{D}{\dot D_0\,S_c\,S_p\,TMR\,WF\,TF\,(SCD/SAD)^2}`],
  qs: [
    {q: '200 cGy at 10 cm, SAD set-up. Output 1.000 cGy/MU at SCD 101.5 cm, Sc = 0.99, Sp = 1.00, TMR = 0.78. MU?', o: ['about 251', 'about 259', 'about 267', 'about 200'], a: 0, e: 'ISL = (101.5/100)² = 1.030. MU = 200 / (1 × 0.99 × 1.00 × 0.78 × 1.030) ≈ 251.'},
    {q: 'In an SSD set-up, Sp is evaluated at…', o: ['the collimator setting', 'the field size at the patient surface', 'the field size at depth', 'the 10 × 10 reference'], a: 1, e: 'For PDD-based (SSD) calculations, phantom scatter uses the field size at the surface, since PDD tables are indexed that way.'},
    {q: 'A wedge factor of 0.70 means the MU, compared with an open field, must be…', o: ['about 43% higher', '30% lower', '30% higher', 'unchanged'], a: 0, e: 'MU scales with 1/WF: 1/0.70 = 1.43.'}
  ]
},
/* ---------------- PART 3 ---------------- */
{
  id: 'isodose', part: 'p3', level: 'Intermediate',
  title: 'Isodose distributions and beam arrangements',
  lede: 'A live planning sandbox. Combine beams, weight them, add wedges and see the isodose distribution in a patient-sized phantom update immediately.',
  figs: ['planner'],
  sections: [
    {h: 'Single and opposed beams', t: String.raw`<p>A single beam gives its highest dose near the entrance. Parallel-opposed pairs give a dose that is uniform along the axis for thin patients and high energies; for thick patients and low energies the edges receive more than the mid-plane (the "tissue lateral effect"). Higher energy reduces this excess.</p>`},
    {h: 'Multiple fields', t: String.raw`<p>Three- and four-field arrangements (e.g. the pelvic box) concentrate dose where the beams overlap and spread entrance dose over more tissue. Weighting changes where the high-dose region sits. Normalization is usually to the isocentre or to a point in the target, with the plan prescribed to an isodose covering the PTV.</p>`},
    {h: 'Wedges', t: String.raw`<p>A wedge tilts the isodose curves; the wedge angle is defined at a reference depth (usually 10 cm). For two wedged beams with hinge angle \(\phi\) (angle between beam axes), the ideal wedge angle is \(\theta = 90° - \phi/2\). The heels (thick ends) point toward each other. Physical wedges harden the beam; dynamic (enhanced) wedges move a jaw during delivery and do not.</p>`}
  ],
  eqs: [String.raw`\theta_{wedge}=90^\circ-\frac{\phi}{2}`],
  qs: [
    {q: 'Two beams are separated by a hinge angle of 90°. The ideal wedge angle is…', o: ['30°', '45°', '60°', '15°'], a: 1, e: 'θ = 90° − 90°/2 = 45°.'},
    {q: 'For a thick patient treated with opposed 6 MV beams, the dose near the entrance surfaces compared with the mid-plane is typically…', o: ['higher', 'lower', 'equal', 'zero'], a: 0, e: 'With large separation and lower energy, the sum of two PDDs peaks near the surfaces: higher energy reduces this.'},
    {q: 'In a wedged pair, the thick ends of the wedges should point…', o: ['toward each other (toward the hinge)', 'away from each other', 'both anteriorly', 'it does not matter'], a: 0, e: 'The region near the hinge gets dose from both beams; the heels reduce dose there to compensate.'}
  ]
},
{
  id: 'hetero', part: 'p3', level: 'Intermediate',
  title: 'Patient data and inhomogeneity corrections',
  lede: 'Lung transmits more radiation than water. See how a low-density slab changes the depth dose beyond it, and where simple corrections break down.',
  figs: ['hetero'],
  sections: [
    {h: 'Patient data', t: String.raw`<p>CT provides external contour, anatomy and electron density through a Hounsfield unit to relative electron density calibration curve, which must be measured for each scanner and protocol. Artefacts from metal and contrast change densities; contrast and implants should be overridden where appropriate.</p>`},
    {h: 'Correction methods', t: String.raw`<ul><li><b>Equivalent path length (EPL, ratio of TAR)</b>: replace the physical depth by the radiological depth \(d'=\sum\rho_i t_i\). Corrects primary attenuation; ignores the size and position of the inhomogeneity for scatter.</li>
    <li><b>Batho power law</b> and <b>equivalent TAR</b>: add some account of scatter geometry.</li>
    <li><b>Convolution/superposition and Monte Carlo</b>: model electron transport, so they show lateral electronic disequilibrium.</li></ul>`},
    {h: 'Where it matters', t: String.raw`<p>Beyond lung the dose is higher than in water (correction factor > 1). Inside lung at high energy and in small fields, lateral electron disequilibrium broadens the penumbra and lowers central dose, and there is a re-build-up at the lung–tissue interface. Pencil-beam and EPL methods overestimate dose in such cases; this is why 6 MV is often preferred for lung SBRT.</p>`}
  ],
  eqs: [String.raw`d_{eff}=\sum_i \rho_i\,t_i`, String.raw`CF=\frac{TAR(d_{eff},r_d)}{TAR(d,r_d)}`],
  qs: [
    {q: 'A beam passes 3 cm tissue, 8 cm lung (ρ = 0.25) and 4 cm tissue. The radiological depth is…', o: ['9 cm', '15 cm', '11 cm', '7 cm'], a: 0, e: 'd_eff = 3 + 8 × 0.25 + 4 = 9 cm.'},
    {q: 'Which algorithm handles lateral electronic disequilibrium in lung best?', o: ['Equivalent path length', 'Pencil beam with 1D scaling', 'Monte Carlo', 'Clarkson integration'], a: 2, e: 'Monte Carlo (and to a good extent collapsed-cone and grid-based Boltzmann solvers) transport electrons explicitly.'},
    {q: 'The HU to electron density curve should be…', o: ['taken from the CT vendor brochure', 'measured for each scanner and protocol with a phantom', 'identical for all scanners', 'only needed for MRI'], a: 1, e: 'HU values depend on scanner, kVp and reconstruction: the calibration must be measured with a density phantom.'}
  ]
},
{
  id: 'volumes', part: 'p3', level: 'Intermediate',
  title: 'Target volumes and margins',
  lede: 'ICRU volumes turn a visible tumour into a volume that will receive the dose despite microscopic spread, motion and set-up error. Change each margin and see the PTV grow.',
  figs: ['volumes'],
  sections: [
    {h: 'ICRU 50, 62 and 83', t: String.raw`<ul><li><b>GTV</b>: visible or palpable disease.</li>
    <li><b>CTV</b>: GTV plus subclinical spread (and electively treated regions).</li>
    <li><b>ITV</b> (ICRU 62): CTV plus internal margin for motion and shape change, often from 4D-CT.</li>
    <li><b>PTV</b>: adds a set-up margin so the CTV receives the prescribed dose with high probability.</li>
    <li><b>OAR / PRV</b>: organs at risk, expanded by a margin into a planning organ-at-risk volume.</li></ul>
    <p>ICRU 83 (IMRT) asks for dose–volume reporting: \(D_{50\%}\) (median), \(D_{98\%}\) (near-minimum), \(D_{2\%}\) (near-maximum).</p>`},
    {h: 'Margin recipes', t: String.raw`<p>The van Herk recipe ensures 90% of patients receive at least 95% of the prescribed dose to the CTV: \(M_{PTV}=2.5\Sigma+0.7\sigma\), with \(\Sigma\) the SD of systematic errors and \(\sigma\) the SD of random errors (combined in quadrature from each source). Systematic errors matter about three times more than random ones. For organs at risk, a recipe by McKenzie is \(M_{PRV}=1.3\Sigma\pm0.5\sigma\).</p>`},
    {h: 'Image guidance', t: String.raw`<p>Daily IGRT (kV/MV imaging, CBCT, surface guidance, MR-guided systems) reduces both errors, so margins can shrink. Respiratory motion is handled with ITV, mid-ventilation planning, gating, breath-hold or tracking.</p>`}
  ],
  eqs: [String.raw`M_{PTV}=2.5\,\Sigma+0.7\,\sigma`, String.raw`\Sigma=\sqrt{\textstyle\sum\Sigma_i^2},\ \ \sigma=\sqrt{\textstyle\sum\sigma_i^2}`],
  qs: [
    {q: 'Σ = 2 mm and σ = 3 mm. The van Herk CTV-to-PTV margin is…', o: ['7.1 mm', '5.0 mm', '6.1 mm', '3.6 mm'], a: 0, e: '2.5 × 2 + 0.7 × 3 = 5 + 2.1 = 7.1 mm.'},
    {q: 'Which volume accounts for internal organ motion?', o: ['GTV', 'CTV', 'ITV', 'PRV'], a: 2, e: 'The ITV (ICRU 62) adds an internal margin for physiological motion and shape changes.'},
    {q: 'In ICRU 83, D2% represents…', o: ['the near-maximum dose', 'the near-minimum dose', 'the mean dose', 'dose to 2 cc'], a: 0, e: 'D2% is the dose received by the hottest 2% of the volume: the near-maximum.'}
  ]
},
{
  id: 'matching', part: 'p3', level: 'Intermediate',
  title: 'Field matching and junctions',
  lede: 'Adjacent fields diverge. Leave a gap on the skin so their edges meet at the chosen depth, without hot or cold spots.',
  figs: ['matching'],
  sections: [
    {h: 'Gap calculation', t: String.raw`<p>For two fields of lengths \(L_1\) and \(L_2\) (defined at their SSDs) meeting at depth \(d\):
    \[S=\frac{L_1}{2}\cdot\frac{d}{SSD_1}+\frac{L_2}{2}\cdot\frac{d}{SSD_2}\]
    Above the junction depth there is a cold triangle; below it, overlap and a hot region. Moving junctions (feathering) during the course spreads any error.</p>`},
    {h: 'Craniospinal and orthogonal matching', t: String.raw`<p>In craniospinal irradiation the lateral cranial fields are rotated (collimator angle \(\theta_{coll}=\arctan(L_{spine}/2\,/\,SSD_{spine})\)) to match the divergence of the spine field, and the couch is rotated (\(\theta_{couch}=\arctan(L_{cranial}/2\,/\,SAD)\)) to match the cranial field divergence. Half-beam blocking (asymmetric jaws) removes divergence at a match line entirely. Modern IMRT/VMAT and tomotherapy reduce the need for junctions.</p>`}
  ],
  eqs: [String.raw`S=\frac{L_1}{2}\frac{d}{SSD_1}+\frac{L_2}{2}\frac{d}{SSD_2}`, String.raw`\theta_{coll}=\arctan\frac{L_2/2}{SSD_2}`],
  qs: [
    {q: 'Two fields, 20 cm and 30 cm long, both at SSD 100 cm, are matched at 5 cm depth. Skin gap?', o: ['1.25 cm', '2.5 cm', '0.5 cm', '1.0 cm'], a: 0, e: 'S = 10 × 5/100 + 15 × 5/100 = 0.5 + 0.75 = 1.25 cm.'},
    {q: 'Below the junction depth of two abutted, gapped fields there is…', o: ['an overlap (hot) region', 'a cold triangle', 'no dose', 'perfect uniformity at all depths'], a: 0, e: 'Diverging edges cross at the match depth: above it a gap (cold), below it overlap (hot).'},
    {q: 'Half-beam blocking at the match line is used because…', o: ['the beam edge on the central axis does not diverge', 'it doubles the dose rate', 'it removes the need for a gap calculation of PDD', 'it reduces MU'], a: 0, e: 'With an asymmetric jaw at the central axis, the field edge is a non-diverging plane.'}
  ]
},
/* ---------------- PART 4 ---------------- */
{
  id: 'electrons', part: 'p4', level: 'Intermediate',
  title: 'Electron beam therapy',
  lede: 'Electrons give a high, fairly uniform dose to a depth set by energy, then fall off sharply. Rules of thumb let you choose an energy at the bedside.',
  figs: ['electron'],
  sections: [
    {h: 'Depth dose features', t: String.raw`<p>Surface dose is high (75–95%, rising with energy). The useful depth is the 90% (or 80%) depth. Beyond it the dose falls steeply to the practical range \(R_p\), followed by a low bremsstrahlung tail (a few percent, larger at high energy).</p>`},
    {h: 'Rules of thumb (MeV, cm in water)', t: String.raw`<ul><li>\(R_{90}\approx E/3.2\), \(R_{80}\approx E/2.8\)</li><li>\(R_p\approx E/2\)</li><li>Mean energy at the surface \(\bar E_0=2.33\,R_{50}\)</li><li>Most probable energy \(E_{p,0}=0.22+1.98R_p+0.0025R_p^2\)</li><li>Energy lost ≈ 2 MeV per cm in water</li></ul>`},
    {h: 'Clinical points', t: String.raw`<p>Bolus raises surface dose and pulls the dose toward the skin. Isodose curves bulge laterally below the surface, and high-value isodoses constrict at depth, so field size must exceed the target. Inhomogeneities (bone, air) shift the distribution; the coefficient of equivalent thickness (CET) scales depths. Output depends strongly on the cut-out size for small fields, and on extended SSD through a virtual source position. Matching electron and photon fields produces hot and cold regions.</p>`}
  ],
  eqs: [String.raw`R_{90}\approx\frac{E}{3.2},\ R_{80}\approx\frac{E}{2.8},\ R_p\approx\frac{E}{2}`, String.raw`\bar E_0=2.33\,R_{50}`],
  qs: [
    {q: 'A target extends to 4 cm depth. Which electron energy, by the 80% rule, is the minimum suitable?', o: ['9 MeV', '12 MeV', '16 MeV', '6 MeV'], a: 1, e: 'R80 ≈ E/2.8 → E ≈ 4 × 2.8 = 11.2 MeV, so 12 MeV.'},
    {q: 'An electron beam has R50 = 5.2 cm. The mean energy at the surface is about…', o: ['12.1 MeV', '10.4 MeV', '15.6 MeV', '8.0 MeV'], a: 0, e: 'Ē0 = 2.33 × 5.2 ≈ 12.1 MeV.'},
    {q: 'The bremsstrahlung tail of an electron depth dose…', o: ['increases with beam energy', 'is absent above 12 MeV', 'is above 20% for all energies', 'is caused by the target'], a: 0, e: 'X-ray contamination from scattering foils, collimators and the patient increases with energy (about 1–5%).'}
  ]
},
{
  id: 'brachy', part: 'p4', level: 'Intermediate',
  title: 'Brachytherapy sources and TG-43',
  lede: 'Dose close to a source is dominated by inverse square. Compare sources, track their decay and see how tissue attenuation and scatter modify the fall-off.',
  figs: ['brachy'],
  sections: [
    {h: 'Source strength', t: String.raw`<p>Sources are specified by air-kerma strength \(S_K\) (U = 1 μGy m² h⁻¹ = 1 cGy cm² h⁻¹), measured with a calibrated well chamber traceable to a standards laboratory. Older units (mg Ra-eq, apparent activity) should be converted with care.</p>`},
    {h: 'AAPM TG-43 formalism', t: String.raw`<p>
    \[\dot D(r,\theta)=S_K\,\Lambda\,\frac{G_L(r,\theta)}{G_L(r_0,\theta_0)}\,g_L(r)\,F(r,\theta)\]
    \(\Lambda\) is the dose-rate constant (cGy h⁻¹ U⁻¹) at \(r_0=1\) cm, \(\theta_0=90°\); \(G_L\) the line-source geometry function (≈ \(1/r^2\) far from the source); \(g_L(r)\) the radial dose function (attenuation and scatter in water); \(F(r,\theta)\) the 2D anisotropy function. For low-energy seeds (I-125, Pd-103) \(g(r)\) falls quickly because photoelectric absorption is important; for Ir-192 scatter build-up nearly balances attenuation out to several cm.</p>`},
    {h: 'HDR, LDR and permanent implants', t: String.raw`<p>HDR (> 12 Gy/h) uses a single Ir-192 (or Co-60) stepping source in an afterloader. LDR (0.4–2 Gy/h) and permanent seed implants deliver dose over days to months. For permanent implants \(D=\dot D_0\,\tau = 1.44\,\dot D_0 T_{1/2}\). TG-43U1 and its updates define consensus data; model-based dose calculation (TG-186) handles tissue heterogeneity.</p>`}
  ],
  eqs: [String.raw`\dot D(r,\theta)=S_K\Lambda\frac{G_L(r,\theta)}{G_L(r_0,\theta_0)}g_L(r)F(r,\theta)`, String.raw`D_{perm}=1.44\,\dot D_0\,T_{1/2}`],
  qs: [
    {q: 'Which source has the steepest radial dose function fall-off in water?', o: ['Ir-192', 'Co-60', 'I-125', 'Cs-137'], a: 2, e: 'Low-energy photons (~28 keV) from I-125 are attenuated strongly in water, so g(r) falls rapidly.'},
    {q: 'The unit U of air-kerma strength equals…', o: ['1 μGy m² h⁻¹', '1 mCi', '1 cGy/h at 1 m', '1 mg Ra-eq'], a: 0, e: '1 U = 1 μGy m² h⁻¹ = 1 cGy cm² h⁻¹.'},
    {q: 'Doubling the distance from a point source (inverse square only) reduces the dose rate to…', o: ['50%', '25%', '12.5%', '75%'], a: 1, e: '(1/2)² = 0.25.'}
  ]
},
{
  id: 'hdr', part: 'p4', level: 'Advanced',
  title: 'HDR dwell-time optimization',
  lede: 'An afterloader steps one source along a catheter. Change dwell times by hand, or optimize them, to shape the prescription isodose around the applicator.',
  figs: ['hdr'],
  sections: [
    {h: 'Shaping dose with time', t: String.raw`<p>With a single stepping source, the only free parameters are the dwell positions and times. Dose at a point is the sum over dwells of \(t_i\,\dot D_i(r_i)\). Equal dwell times give a dose that sags at the ends of the active length, so optimization raises the end dwell times (the classical Paris/Manchester insight, now automated).</p>`},
    {h: 'Optimization methods', t: String.raw`<p>Geometric optimization weights dwells by their distance to others; dose-point optimization fits doses at chosen points (as in this demo); volumetric inverse methods (IPSA, HIPO) optimize DVH objectives on contoured volumes. Dwell-time modulation restrictions avoid very long single dwells that create hot spots.</p>`},
    {h: 'Cervix brachytherapy', t: String.raw`<p>GEC-ESTRO image-guided brachytherapy prescribes to the HR-CTV (D90) with limits on \(D_{2cc}\) for bladder, rectum and sigmoid, in EQD2 combined with external beam. Point A (2 cm superior along the tandem and 2 cm lateral) remains a reference for comparison.</p>`}
  ],
  eqs: [String.raw`D(P)=\sum_i t_i\,\dot D_i(r_i)`],
  qs: [
    {q: 'With equal dwell times along a straight catheter, the prescription isodose…', o: ['narrows near the ends', 'bulges near the ends', 'is a perfect cylinder', 'is spherical'], a: 0, e: 'Points near the ends receive dose from fewer dwells, so the isodose waists in near the ends of the active length.'},
    {q: 'To make the 100% isodose more cylindrical, the optimizer will…', o: ['increase the end dwell times', 'decrease the end dwell times', 'move the source faster everywhere', 'remove the central dwells'], a: 0, e: 'End dwells must compensate for missing neighbours.'},
    {q: 'In GEC-ESTRO cervix planning, OAR dose is usually reported as…', o: ['D2cc', 'Dmean', 'V20', 'D50%'], a: 0, e: 'The minimum dose to the most irradiated 2 cm³ of bladder, rectum and sigmoid.'}
  ]
},
/* ---------------- PART 5 ---------------- */
{
  id: 'shielding', part: 'p5', level: 'Intermediate',
  title: 'Shielding design (NCRP 151)',
  lede: 'Size a primary barrier from workload, use, occupancy and distance, then convert transmission into concrete thickness.',
  figs: ['shield'],
  sections: [
    {h: 'Primary barrier', t: String.raw`<p>The required transmission is \(B=\dfrac{P\,d^2}{W\,U\,T}\), where \(P\) is the shielding design goal (0.1 mSv/week controlled, 0.02 mSv/week uncontrolled, NCRP 151), \(d\) the distance from target to the point 0.3 m beyond the barrier, \(W\) the workload (Gy/week at 1 m), \(U\) the use factor and \(T\) the occupancy factor. The number of tenth-value layers \(n=-\log_{10}B\) and thickness \(t=TVL_1+(n-1)TVL_e\).</p>`},
    {h: 'Secondary barriers', t: String.raw`<p>Leakage (limited to 0.1% of the useful beam at 1 m) and patient scatter must also be shielded. Scatter depends on angle and is softer. When the leakage and scatter barriers differ by less than one TVL, add an HVL to the thicker one; if more, use the thicker one. Above 10 MV, neutrons need hydrogenous material (concrete, borated polyethylene) and maze and door design.</p>`},
    {h: 'Dose limits (ICRP 103)', t: String.raw`<ul><li>Occupational: 20 mSv/y averaged over 5 years (no more than 50 mSv in any year)</li><li>Public: 1 mSv/y</li><li>Lens of the eye (occupational): 20 mSv/y</li><li>Skin and extremities (occupational): 500 mSv/y</li><li>Embryo/fetus of a declared pregnant worker: 1 mSv for the remainder of the pregnancy</li></ul><p>Always confirm against your national regulations.</p>`}
  ],
  eqs: [String.raw`B=\frac{P\,d^2}{W\,U\,T}`, String.raw`n=-\log_{10}B`, String.raw`t=TVL_1+(n-1)\,TVL_e`],
  qs: [
    {q: 'A required transmission of 1.0 × 10⁻⁵ needs how many TVLs?', o: ['5', '10', '2.3', '50'], a: 0, e: 'n = −log10(10⁻⁵) = 5.'},
    {q: 'Occupancy factor T for a fully occupied office is…', o: ['1', '1/5', '1/20', '1/40'], a: 0, e: 'Offices, labs and nurse stations are fully occupied areas: T = 1 (NCRP 151 guidance).'},
    {q: 'Neutron shielding becomes important above about…', o: ['10 MV', '4 MV', '1.25 MV', '50 kV'], a: 0, e: 'Photoneutron production thresholds in high-Z head materials are exceeded at about 8–10 MV.'}
  ]
},
{
  id: 'qa', part: 'p5', level: 'Intermediate',
  title: 'Linac quality assurance (TG-142)',
  lede: 'A tolerance table is the backbone of a QA programme. Filter by frequency and check measurements against tolerances.',
  figs: ['qa'],
  sections: [
    {h: 'Why tests have frequencies', t: String.raw`<p>Parameters likely to drift quickly or that have severe consequences (output, lasers, door interlock) are checked daily; slower drifts monthly; full beam data and calibration annually. Tolerances are tighter for SRS/SBRT. TG-142 (2009) is the classic reference; newer reports (e.g. TG-198 implementation guidance, MPPG 8) refine it, and many centres follow risk-based (TG-100) approaches.</p>`},
    {h: 'Patient-specific QA', t: String.raw`<p>IMRT/VMAT plans are typically verified with array or EPID measurements and gamma analysis. AAPM TG-218 recommends a 3%/2 mm criterion with a 10% low-dose threshold, absolute dose, global normalization, universal tolerance limit ≥ 95% passing and action limit ≥ 90%.</p>`},
    {h: 'Gamma index', t: String.raw`<p>\[\Gamma(\vec r_m,\vec r_c)=\sqrt{\frac{|\vec r_c-\vec r_m|^2}{\Delta d^2}+\frac{(D_c-D_m)^2}{\Delta D^2}},\quad \gamma=\min\Gamma\]
    A point passes if \(\gamma\le 1\).</p>`}
  ],
  eqs: [String.raw`\gamma(\vec r_m)=\min_{\vec r_c}\sqrt{\frac{\Delta r^2}{\Delta d^2}+\frac{\Delta D^2}{\Delta D_M^2}}`],
  qs: [
    {q: 'In TG-142, the daily photon output constancy tolerance is…', o: ['3%', '1%', '5%', '0.5%'], a: 0, e: 'Daily output constancy is 3%; monthly 2%; annual calibration 1%.'},
    {q: 'TG-218 recommends gamma criteria of…', o: ['3%/2 mm, 10% threshold', '5%/5 mm', '1%/1 mm', '3%/3 mm local, no threshold'], a: 0, e: 'TG-218: 3%/2 mm, global normalization, 10% low-dose threshold.'},
    {q: 'A point with dose difference 2% and distance-to-agreement 1 mm, using 3%/2 mm, has γ ≈…', o: ['0.83', '1.20', '0.50', '1.00'], a: 0, e: '√((2/3)² + (1/2)²) = √(0.444 + 0.25) = 0.83.'}
  ]
},
/* ---------------- PART 6 ---------------- */
{
  id: 'algorithms', part: 'p6', level: 'Advanced',
  title: 'Dose calculation algorithms',
  lede: 'From correction-based methods to Monte Carlo: what each algorithm models, what it misses, and the trade-off with speed.',
  figs: ['algos'],
  sections: [
    {h: 'Correction-based (type a)', t: String.raw`<p>Start from measured water data (PDD, TMR, profiles) and correct for contour, obliquity and density along the ray (EPL, Batho). Fast and transparent; used for independent MU checks. They miss lateral scatter and electron transport changes.</p>`},
    {h: 'Kernel-based', t: String.raw`<p>Dose = TERMA convolved with an energy deposition kernel (point kernel from Monte Carlo). <b>Pencil beam</b> methods scale kernels in one dimension only (type a). <b>Convolution/superposition</b> and <b>collapsed cone</b> (and AAA, partly) scale kernels by density in 3D (type b), so they model lateral electron transport reasonably.</p>
    \[D(\vec r)=\int T(\vec r^{\,\prime})\,K(\vec r-\vec r^{\,\prime})\,d^3r'\]`},
    {h: 'Transport-based', t: String.raw`<p><b>Monte Carlo</b> simulates individual particle histories; statistical noise falls as \(1/\sqrt N\). <b>Grid-based Boltzmann solvers</b> (e.g. Acuros XB) solve the transport equation deterministically. Both report dose to medium or dose to water; the difference matters in bone. These are the reference in lung, at interfaces and for small fields.</p>`}
  ],
  eqs: [String.raw`D(\vec r)=\int T(\vec r^{\,\prime})\,K(\vec r-\vec r^{\,\prime})\,d^3r'`, String.raw`\sigma_{MC}\propto\frac{1}{\sqrt N}`],
  qs: [
    {q: 'TERMA stands for…', o: ['Total energy released per unit mass', 'Transferred electron radiation mass attenuation', 'Total electron range in matter', 'Tissue equivalent radiation measurement'], a: 0, e: 'TERMA = total energy released per unit mass by primary photons: μ/ρ × Ψ.'},
    {q: 'To halve the statistical uncertainty of a Monte Carlo calculation, the number of histories must…', o: ['quadruple', 'double', 'halve', 'stay the same'], a: 0, e: 'σ ∝ 1/√N: halving σ needs 4N.'},
    {q: 'Which algorithm class is least accurate in a small field in lung?', o: ['1D pencil beam', 'Collapsed cone', 'Monte Carlo', 'Boltzmann solver'], a: 0, e: 'Pencil beam methods with 1D density scaling do not model lateral electron transport and overestimate dose in lung.'}
  ]
},
{
  id: 'imrt', part: 'p6', level: 'Advanced',
  title: 'IMRT and inverse planning',
  lede: 'Seven modulated beams wrap dose around a concave target while sparing the cord. Compare open conformal fields with an inverse-optimized plan, and watch the optimizer work.',
  figs: ['imrt'],
  sections: [
    {h: 'Why modulate', t: String.raw`<p>Uniform beams cannot produce a concave dose distribution. If each beam is divided into beamlets with independent weights, a cost function on the resulting dose can be minimized. Typical objective: \(f(\vec w)=\sum_{i\in T}(D_i-D_p)^2+\sum_{j\in OAR}\lambda_j\,\max(0,D_j-D_{lim})^2\), subject to \(w\ge0\). The optimizer produces fluence maps; leaf sequencing converts them to MLC segments (step-and-shoot or sliding window).</p>`},
    {h: 'VMAT and delivery', t: String.raw`<p>VMAT modulates leaf positions, dose rate and gantry speed during continuous rotation, giving similar plan quality in shorter delivery times. Plans are more complex: aperture complexity, small segments and interplay with respiratory motion need attention, and patient-specific QA is routine.</p>`},
    {h: 'Trade-offs', t: String.raw`<p>Better conformity comes with more MU (more leakage), a low-dose bath spread over more tissue, and steeper gradients that make set-up errors more consequential. Multi-criteria optimization and knowledge-based planning help explore the trade-offs between target coverage and organ sparing.</p>`}
  ],
  eqs: [String.raw`f(\vec w)=\sum_{i\in T}(D_i-D_p)^2+\sum_{j}\lambda_j\max(0,D_j-D_{lim})^2`, String.raw`D_i=\sum_k A_{ik}w_k`],
  qs: [
    {q: 'In inverse planning, the dose-influence matrix A relates…', o: ['beamlet weights to voxel doses', 'MU to dose rate', 'CT numbers to density', 'MLC speed to gantry speed'], a: 0, e: 'D = A·w: each element A_ik is the dose to voxel i per unit weight of beamlet k.'},
    {q: 'A known disadvantage of IMRT compared with 3D-CRT is…', o: ['more MU and a larger low-dose volume', 'poorer conformity', 'inability to spare OARs', 'no need for QA'], a: 0, e: 'Modulated plans need more MU (more leakage) and spread low dose over more tissue.'},
    {q: 'VMAT varies during delivery…', o: ['MLC positions, dose rate and gantry speed', 'only the gantry angle', 'only the beam energy', 'the SSD'], a: 0, e: 'VMAT can modulate MLC shape, dose rate and gantry speed simultaneously.'}
  ]
},
{
  id: 'dvh', part: 'p6', level: 'Advanced',
  title: 'Plan evaluation: DVHs and indices',
  lede: 'A dose–volume histogram compresses a 3D dose into a curve per structure. Move the plan parameters and read off the numbers used in clinical plan review.',
  figs: ['dvh', 'srs'],
  sections: [
    {h: 'Reading a DVH', t: String.raw`<p>A cumulative DVH gives, for each dose \(D\), the fraction of the structure receiving at least \(D\). \(V_x\) is the volume receiving at least \(x\) Gy; \(D_x\) the minimum dose to the hottest \(x\)% (or cc). An ideal target DVH is a step at the prescription; an ideal OAR DVH hugs the axes. DVHs lose spatial information: always review the dose slice by slice.</p>`},
    {h: 'Indices', t: String.raw`<ul><li>Homogeneity index (ICRU 83): \(HI=(D_{2\%}-D_{98\%})/D_{50\%}\) (0 is ideal).</li>
    <li>RTOG conformity index: \(CI=PIV/TV\) (prescription isodose volume over target volume).</li>
    <li>Paddick conformity index: \(CI_P=TV_{PIV}^2/(TV\cdot PIV)\) (1 is ideal; penalizes both under-coverage and spill).</li>
    <li>Gradient index: \(GI=PIV_{50\%}/PIV\), lower is a steeper fall-off (around 3 or below is typical for good SRS).</li></ul>`},
    {h: 'Organ constraints', t: String.raw`<p>QUANTEC (2010) and later HyTEC (for hypofractionation) summarise dose–volume–outcome data, for example lung \(V_{20Gy}\) ≲ 30–35% and mean lung dose ≲ 20 Gy for a pneumonitis risk ≲ 20% (conventional fractionation). Constraints are protocol-specific: use your local protocol.</p>`}
  ],
  eqs: [String.raw`HI=\frac{D_{2\%}-D_{98\%}}{D_{50\%}}`, String.raw`CI_{Paddick}=\frac{TV_{PIV}^2}{TV\cdot PIV}`, String.raw`GI=\frac{PIV_{50\%}}{PIV}`],
  qs: [
    {q: 'TV = 2.0 cc, PIV = 2.4 cc, TV_PIV = 1.9 cc. Paddick CI?', o: ['0.75', '0.95', '1.20', '0.79'], a: 0, e: 'CI = 1.9² / (2.0 × 2.4) = 3.61 / 4.8 ≈ 0.75.'},
    {q: 'D98% = 57 Gy, D2% = 63 Gy, D50% = 60 Gy. HI?', o: ['0.10', '0.05', '0.95', '6.0'], a: 0, e: '(63 − 57)/60 = 0.10.'},
    {q: 'A major limitation of the DVH is that it…', o: ['loses spatial information about where dose falls', 'cannot show OAR doses', 'needs Monte Carlo', 'only works for photons'], a: 0, e: 'A DVH does not show where hot or cold spots are, e.g. whether a cold spot is in the GTV.'}
  ]
},
{
  id: 'protons', part: 'p6', level: 'Advanced',
  title: 'Proton therapy',
  lede: 'Protons deposit most energy at the end of their range. Build a spread-out Bragg peak from pristine peaks and compare it with a photon beam.',
  figs: ['proton'],
  sections: [
    {h: 'The Bragg peak', t: String.raw`<p>Stopping power rises as protons slow (\(S\propto 1/v^2\) roughly), so dose peaks just before the end of range. Range in water follows the Bragg–Kleeman rule \(R=\alpha E^p\) with \(\alpha\approx0.0022\) cm MeV\(^{-p}\), \(p\approx1.77\): about 7.6 cm at 100 MeV, 15.6 cm at 150 MeV and 32 cm at 225 MeV. Range straggling (about 1.2% of range) widens the peak; nuclear interactions remove about 1% of protons per cm.</p>`},
    {h: 'SOBP and delivery', t: String.raw`<p>A spread-out Bragg peak (SOBP) sums peaks of decreasing range and weight. Its entrance dose rises with modulation width. Passive scattering uses range modulator wheels, scatterers, apertures and compensators; pencil beam scanning (PBS) paints spots energy layer by energy layer and enables intensity-modulated proton therapy (IMPT).</p>`},
    {h: 'Uncertainties and RBE', t: String.raw`<p>Range uncertainty (CT number to stopping power conversion, anatomy changes) is typically handled with margins of about 3.5% of range + 1–3 mm, and robust optimization. A constant RBE of 1.1 is used clinically, although RBE rises toward the distal end of the peak (higher LET). Doses are reported in Gy(RBE).</p>`}
  ],
  eqs: [String.raw`R=\alpha E^{p},\ \alpha\approx0.0022,\ p\approx1.77`, String.raw`D_{RBE}=1.1\times D_{phys}`],
  qs: [
    {q: 'Using R = 0.0022 E^1.77, the range of a 150 MeV proton in water is about…', o: ['15.6 cm', '7.7 cm', '25 cm', '3.3 cm'], a: 0, e: '0.0022 × 150^1.77 ≈ 0.0022 × 7 110 ≈ 15.6 cm.'},
    {q: 'Increasing the SOBP modulation width will…', o: ['increase the entrance dose relative to the plateau', 'decrease the entrance dose', 'remove the distal fall-off', 'increase the range'], a: 0, e: 'More shallower peaks add their entrance dose: the entrance-to-plateau ratio rises.'},
    {q: 'Clinical proton RBE is conventionally taken as…', o: ['1.1', '1.0', '1.5', '3.0'], a: 0, e: 'A generic RBE of 1.1 relative to Co-60 photons.'}
  ]
},
/* ---------------- PART 7 ---------------- */
{
  id: 'lq', part: 'p7', level: 'Introductory',
  title: 'Linear-quadratic model, BED and EQD2',
  lede: 'A compact model of cell survival that underpins fractionation. Compare schedules on a common scale.',
  figs: ['lq', 'bed'],
  sections: [
    {h: 'The model', t: String.raw`<p>Surviving fraction after dose \(d\): \(S=e^{-(\alpha d+\beta d^2)}\). After \(n\) equal fractions with full repair: \(S=e^{-n(\alpha d+\beta d^2)}\). The ratio \(\alpha/\beta\) (Gy) is the dose at which linear and quadratic kill are equal: about 10 Gy for most tumours and early-responding tissues, about 3 Gy for late-responding tissues (prostate cancer may be around 1.5 Gy).</p>`},
    {h: 'BED and EQD2', t: String.raw`<p>\[BED=nd\left(1+\frac{d}{\alpha/\beta}\right),\qquad EQD2=\frac{BED}{1+2/(\alpha/\beta)}\]
    Low α/β tissues are more sensitive to fraction size. Large fractions therefore hurt late-responding normal tissues most, unless the tumour also has a low α/β (as is thought for prostate and breast cancer), which is the rationale for moderate hypofractionation there.</p>`},
    {h: 'The 5 Rs', t: String.raw`<p>Repair, Redistribution (cell cycle), Repopulation, Reoxygenation, and intrinsic Radiosensitivity. Repopulation in long courses is sometimes modelled by subtracting dose after a kick-off time; the LQ model is less reliable at very high doses per fraction.</p>`}
  ],
  eqs: [String.raw`S=e^{-n(\alpha d+\beta d^2)}`, String.raw`BED=nd\left(1+\frac{d}{\alpha/\beta}\right)`, String.raw`EQD2=\frac{BED}{1+2/(\alpha/\beta)}`],
  qs: [
    {q: '60 Gy in 30 fractions, α/β = 10 Gy. BED?', o: ['72 Gy', '60 Gy', '100 Gy', '66 Gy'], a: 0, e: 'BED = 60 × (1 + 2/10) = 72 Gy.'},
    {q: 'EQD2 of 40 Gy in 15 fractions for late effects (α/β = 3 Gy) is about…', o: ['45.3 Gy', '40 Gy', '50 Gy', '38.1 Gy'], a: 0, e: 'd = 2.67; BED = 40 × (1 + 2.67/3) = 75.6; EQD2 = 75.6/1.667 = 45.3 Gy.'},
    {q: 'Tissues with a low α/β are…', o: ['more sensitive to changes in dose per fraction', 'insensitive to fractionation', 'always tumours', 'early-responding'], a: 0, e: 'With low α/β, the quadratic term matters more: large fractions cause relatively more damage.'}
  ]
},
{
  id: 'tcp', part: 'p7', level: 'Introductory',
  title: 'Therapeutic ratio: TCP and NTCP',
  lede: 'Tumour control and complication probabilities are both sigmoid in dose. The gap between them is the therapeutic window.',
  figs: ['tcp'],
  sections: [
    {h: 'Dose–response curves', t: String.raw`<p>A logistic model: \(P(D)=1/[1+(D_{50}/D)^{4\gamma_{50}}]\), where \(D_{50}\) is the dose for 50% response and \(\gamma_{50}\) the normalized slope (percentage points of response per 1% dose change, at 50%). Steep curves (γ₅₀ of 2–4) mean a few percent dose error makes a large difference in outcome, which is the reason for the 5% overall dose accuracy goal.</p>`},
    {h: 'NTCP models', t: String.raw`<p>The Lyman–Kutcher–Burman model uses a generalized EUD \(gEUD=(\sum v_iD_i^{1/n})^n\) with volume parameter \(n\): small \(n\) for serial organs (spinal cord), large \(n\) (near 1, mean dose) for parallel organs (lung, liver).</p>`},
    {h: 'Therapeutic ratio', t: String.raw`<p>The probability of uncomplicated control \(P_+=TCP\,(1-NTCP)\) peaks at an optimal dose. Better physical dose distributions move the NTCP curve to the right, widening the window.</p>`}
  ],
  eqs: [String.raw`P(D)=\frac{1}{1+(D_{50}/D)^{4\gamma_{50}}}`, String.raw`gEUD=\left(\sum_i v_iD_i^{1/n}\right)^n`, String.raw`P_+=TCP\,(1-NTCP)`],
  qs: [
    {q: 'With γ50 = 3, a 2% dose reduction near D50 lowers the response probability by about…', o: ['6 percentage points', '2 percentage points', '3 percentage points', '0.6 percentage points'], a: 0, e: 'γ50 is the change in response (%) per 1% change in dose: 3 × 2 = 6 percentage points.'},
    {q: 'In the LKB model, a serial organ such as the spinal cord has…', o: ['a small volume parameter n', 'n close to 1', 'no dependence on maximum dose', 'a large D50 by definition'], a: 0, e: 'Small n means the gEUD approaches the maximum dose: serial behaviour.'},
    {q: 'Improving dose conformity primarily…', o: ['shifts the NTCP curve to higher prescribed doses', 'shifts the TCP curve to lower doses', 'changes the tumour α/β', 'removes the need for margins'], a: 0, e: 'Less normal tissue in the high dose region means complications occur at higher prescription doses.'}
  ]
}
];
