// Formula sheet: every key equation with its name, symbols and when to use it.
// Each entry: n (name), f (KaTeX), w (symbols: [symbol, meaning]), u (when to use / pitfalls).
// Replaces the bare m.eqs list wherever an entry exists for a module.
window.RT_FORMULAS = {

decay: [
  {n: 'Exponential decay', f: String.raw`A(t)=A_0\,e^{-\lambda t}=A_0\,e^{-0.693\,t/T_{1/2}}`,
   w: [[String.raw`A_0`, 'activity at the reference time (Bq or Ci)'], [String.raw`\lambda`, String.raw`decay constant, \(\lambda=\ln 2/T_{1/2}\)`], [String.raw`t`, String.raw`elapsed time, in the same unit as \(T_{1/2}\)`]],
   u: 'Use for every source decay correction: Co-60 output, HDR Ir-192 source strength, check sources. Co-60 loses about 1.1% per month, Ir-192 about 1% per day.'},
  {n: 'Activity and number of nuclei', f: String.raw`A=\lambda N`,
   w: [[String.raw`N`, 'number of undecayed nuclei'], [String.raw`\lambda`, String.raw`decay constant (s\(^{-1}\)) when \(A\) is in Bq`]],
   u: 'Links activity to the amount of radioactive material. Keep λ in s⁻¹ to get Bq.'},
  {n: 'Mean life', f: String.raw`\tau=\frac{1}{\lambda}=1.44\,T_{1/2}`,
   w: [[String.raw`\tau`, 'average lifetime of a nucleus'], [String.raw`T_{1/2}`, 'half-life']],
   u: 'A permanent implant delivers its total dose as if the initial dose rate lasted for one mean life.'},
  {n: 'Time of maximum daughter activity', f: String.raw`t_{max}=\frac{\ln(\lambda_2/\lambda_1)}{\lambda_2-\lambda_1}`,
   w: [[String.raw`\lambda_1`, 'parent decay constant'], [String.raw`\lambda_2`, 'daughter decay constant']],
   u: 'Best time to elute a generator, about 23 h for Mo-99 → Tc-99m. Valid when the daughter starts at zero activity.'},
  {n: 'Transient equilibrium ratio', f: String.raw`\frac{A_2}{A_1}=\frac{\lambda_2}{\lambda_2-\lambda_1}\quad(\lambda_2>\lambda_1)`,
   w: [[String.raw`A_1,\,A_2`, 'parent and daughter activities']],
   u: 'Reached after several daughter half-lives. When the parent lives much longer (λ₁ ≪ λ₂) the ratio tends to 1: secular equilibrium.'}
],

xray: [
  {n: 'Maximum photon energy', f: String.raw`E_{max}=e\,V_{peak}`,
   w: [[String.raw`e`, 'electron charge'], [String.raw`V_{peak}`, 'peak tube voltage (kVp)']],
   u: 'A 100 kVp tube produces photons up to 100 keV. The mean energy of the spectrum is roughly one third of this.'},
  {n: 'Minimum wavelength (Duane–Hunt)', f: String.raw`\lambda_{min}=\frac{hc}{eV_{peak}}=\frac{12.4}{V_{peak}\,[\text{kV}]}\ \text{Å}`,
   w: [[String.raw`h c`, String.raw`\(12.4\) keV·Å`]],
   u: 'The short-wavelength cut-off of the bremsstrahlung spectrum. It depends only on the voltage, not on the target.'},
  {n: 'Radiative to collisional loss', f: String.raw`\frac{(dE/dx)_{rad}}{(dE/dx)_{col}}\approx\frac{Z\,E}{800}`,
   w: [[String.raw`Z`, 'atomic number of the target'], [String.raw`E`, 'electron kinetic energy (MeV)']],
   u: 'Explains why diagnostic tubes are inefficient (under 1% of the energy becomes x-rays in tungsten at 100 keV) and why high-Z targets are used.'}
],

linac: [
  {n: 'Monitor unit definition', f: String.raw`1\,\text{MU} \equiv 1\,\text{cGy at } d_{max},\ 10\times10\,\text{cm}^2,\ \text{reference SSD or SAD}`,
   w: [[String.raw`d_{max}`, 'depth of maximum dose'], [String.raw`\text{MU}`, 'monitor unit, counted by the transmission ion chamber']],
   u: 'The calibration condition varies by clinic (SSD 100 cm or SAD 100 cm). Always check which one your MU tables assume.'},
  {n: 'Total electron energy', f: String.raw`E=\gamma\,m_ec^2,\qquad \gamma=\frac{1}{\sqrt{1-v^2/c^2}}`,
   w: [[String.raw`m_ec^2`, '0.511 MeV, electron rest energy'], [String.raw`\gamma`, 'Lorentz factor']],
   u: 'A 6 MeV electron moves at over 99% of the speed of light, so in the accelerating waveguide it gains energy almost without gaining speed.'}
],

interactions: [
  {n: 'Narrow-beam attenuation', f: String.raw`I=I_0\,e^{-\mu x}`,
   w: [[String.raw`I_0`, 'incident intensity'], [String.raw`\mu`, String.raw`linear attenuation coefficient (cm\(^{-1}\))`], [String.raw`x`, 'thickness (cm)']],
   u: 'Valid only for a narrow, monoenergetic beam with scatter excluded. Broad beams need a build-up factor.'},
  {n: 'Half- and tenth-value layer', f: String.raw`HVL=\frac{\ln 2}{\mu}=\frac{0.693}{\mu},\qquad TVL=\frac{\ln 10}{\mu}=3.32\,HVL`,
   w: [[String.raw`HVL`, 'thickness that halves the intensity'], [String.raw`TVL`, 'thickness that reduces it to one tenth']],
   u: 'For polychromatic beams the second HVL is larger than the first because the beam hardens.'},
  {n: 'Total attenuation coefficient', f: String.raw`\mu=\tau+\sigma_C+\kappa+\sigma_{coh}`,
   w: [[String.raw`\tau`, 'photoelectric'], [String.raw`\sigma_C`, 'Compton'], [String.raw`\kappa`, 'pair production'], [String.raw`\sigma_{coh}`, 'coherent (Rayleigh) scattering']],
   u: 'Photoelectric dominates at low energy (∝ Z³/E³), Compton across the therapy range in tissue, pair production above about 10 MeV (∝ Z).'},
  {n: 'Compton scattered photon energy', f: String.raw`h\nu'=\frac{h\nu}{1+\alpha(1-\cos\theta)},\qquad \alpha=\frac{h\nu}{m_ec^2}`,
   w: [[String.raw`h\nu`, 'incident photon energy'], [String.raw`\theta`, 'photon scattering angle'], [String.raw`m_ec^2`, '0.511 MeV']],
   u: 'Back-scattered photons (θ = 180°) never exceed 255 keV, and photons scattered at 90° never exceed 511 keV, whatever the incident energy. This sets secondary shielding needs.'},
  {n: 'Transfer and absorption coefficients', f: String.raw`\mu_{tr}=\mu\,\frac{\bar E_{tr}}{h\nu},\qquad \mu_{en}=\mu_{tr}(1-g)`,
   w: [[String.raw`\bar E_{tr}`, 'mean energy transferred to charged particles'], [String.raw`g`, 'fraction lost to bremsstrahlung (small in tissue)']],
   u: 'μ_en/ρ is the coefficient used to convert photon fluence to dose.'}
],

kerma: [
  {n: 'Kerma from energy fluence', f: String.raw`K=\Psi\left(\frac{\mu_{tr}}{\rho}\right),\qquad K_{col}=\Psi\left(\frac{\mu_{en}}{\rho}\right)`,
   w: [[String.raw`\Psi`, String.raw`energy fluence (J m\(^{-2}\))`], [String.raw`\mu_{tr}/\rho,\ \mu_{en}/\rho`, 'mass energy transfer and absorption coefficients']],
   u: 'K = K_col + K_rad. Only collision kerma is deposited locally.'},
  {n: 'Dose and collision kerma', f: String.raw`D=K_{col}\ \ (\text{CPE}),\qquad D=\beta\,K_{col}\ \ (\text{TCPE})`,
   w: [[String.raw`\beta`, 'slightly above 1 beyond the build-up region']],
   u: 'Charged-particle equilibrium fails in the build-up region, near interfaces and at the field edge.'},
  {n: 'Bragg–Gray cavity relation', f: String.raw`D_{med}=D_{gas}\left(\frac{\bar S}{\rho}\right)^{med}_{gas}`,
   w: [[String.raw`D_{gas}`, 'dose to the gas in the cavity'], [String.raw`(\bar S/\rho)^{med}_{gas}`, 'mean mass collision stopping-power ratio']],
   u: 'Requires a cavity small enough not to disturb the electron fluence. The basis of all ion-chamber dosimetry.'}
],

calibration: [
  {n: 'Absorbed dose to water (TG-51 / TRS-398)', f: String.raw`D_w^Q = M\,k_Q\,N_{D,w}^{^{60}\text{Co}}`,
   w: [[String.raw`M`, 'fully corrected chamber reading'], [String.raw`k_Q`, 'beam-quality conversion factor'], [String.raw`N_{D,w}^{^{60}\text{Co}}`, 'calibration coefficient from the standards laboratory']],
   u: 'M already includes P_TP, P_ion, P_pol and P_elec.'},
  {n: 'Temperature–pressure correction', f: String.raw`P_{TP}=\frac{273.2+T}{295.2}\cdot\frac{101.33}{P}`,
   w: [[String.raw`T`, 'temperature in the chamber (°C)'], [String.raw`P`, 'air pressure (kPa)']],
   u: 'For vented chambers. Reference conditions are 22 °C and 101.33 kPa (TG-51); TRS-398 uses 20 °C, so 293.2 replaces 295.2.'},
  {n: 'Ion recombination (two-voltage method)', f: String.raw`P_{ion}=\frac{1-V_H/V_L}{M_H/M_L-V_H/V_L}`,
   w: [[String.raw`V_H,\,V_L`, 'high and low polarizing voltages'], [String.raw`M_H,\,M_L`, 'readings at those voltages']],
   u: 'This form is for pulsed beams (linacs) and is reliable while P_ion stays below about 1.05. Continuous beams such as Co-60 use squared voltage ratios.'},
  {n: 'Electron reference depth', f: String.raw`d_{ref}=0.6\,R_{50}-0.1\ \text{cm}`,
   w: [[String.raw`R_{50}`, 'depth of 50% dose (cm)']],
   u: 'Used for electron beam calibration in both protocols.'}
],

pdd: [
  {n: 'Percentage depth dose', f: String.raw`PDD(d)=100\,\frac{D_d}{D_{d_{max}}}`,
   w: [[String.raw`D_d`, 'dose at depth d on the central axis'], [String.raw`D_{d_{max}}`, 'dose at the depth of maximum']],
   u: 'Defined at fixed SSD. PDD increases with energy, field size and SSD.'},
  {n: 'Inverse square law', f: String.raw`\frac{\dot D_1}{\dot D_2}=\left(\frac{r_2}{r_1}\right)^2`,
   w: [[String.raw`r_1,\,r_2`, 'distances from the source']],
   u: 'Holds for a point source in vacuum or air. In a phantom, scatter and attenuation must be added.'},
  {n: 'Mayneord F factor', f: String.raw`F=\left(\frac{f_2+d_m}{f_1+d_m}\right)^2\left(\frac{f_1+d}{f_2+d}\right)^2`,
   w: [[String.raw`f_1,\,f_2`, 'old and new SSD'], [String.raw`d_m`, 'depth of maximum'], [String.raw`d`, 'depth of interest']],
   u: 'PDD at the new SSD ≈ F × PDD at the old SSD. It ignores the change in scatter, so it overestimates slightly for large fields.'},
  {n: 'Equivalent square field', f: String.raw`s_{eq}=\frac{4A}{P}=\frac{2ab}{a+b}`,
   w: [[String.raw`a,\,b`, 'sides of the rectangular field'], [String.raw`A/P`, 'area over perimeter']],
   u: 'Use the equivalent square to read PDD, TMR and output factors from square-field tables. Less accurate for very elongated fields.'}
],

tmr: [
  {n: 'Tissue–air ratio', f: String.raw`TAR(d,r_d)=\frac{D_d}{D_{fs}}`,
   w: [[String.raw`D_d`, 'dose at depth d in the phantom'], [String.raw`D_{fs}`, 'dose to a small mass of tissue in air at the same point'], [String.raw`r_d`, 'field size at that depth']],
   u: 'Independent of SSD. At d_max it equals the backscatter (peak scatter) factor.'},
  {n: 'Tissue–maximum ratio', f: String.raw`TMR(d,r_d)=\frac{D_d}{D_{d_{max}}}\ \ \text{(same point, same SAD)}`,
   w: [[String.raw`D_{d_{max}}`, 'dose at the same point with only d_max of tissue above it']],
   u: 'Preferred for isocentric (SAD) treatments because it does not depend on the source distance.'},
  {n: 'TMR from PDD', f: String.raw`TMR(d,r_d)=\frac{PDD(d,r,f)}{100}\left(\frac{f+d}{f+d_m}\right)^2\frac{S_p(r_{d_m})}{S_p(r_d)}`,
   w: [[String.raw`f`, 'SSD of the PDD data'], [String.raw`r`, 'field size at the surface'], [String.raw`S_p`, 'phantom scatter factor']],
   u: 'Field sizes are defined at different depths in the two quantities: r at the surface for PDD, r_d at depth for TMR.'},
  {n: 'Total scatter factor', f: String.raw`S_{c,p}=S_c\,S_p`,
   w: [[String.raw`S_c`, 'collimator (head) scatter factor, measured in air'], [String.raw`S_p`, 'phantom scatter factor']],
   u: 'S_c follows the collimator setting; S_p follows the field size actually irradiated in the patient. They differ when blocks or MLCs shape the field.'}
],

profiles: [
  {n: 'Geometric penumbra', f: String.raw`p_{geom}=s\,\frac{SSD+d-SDD}{SDD}`,
   w: [[String.raw`s`, 'source diameter'], [String.raw`SDD`, 'source-to-diaphragm (collimator) distance'], [String.raw`d`, 'depth']],
   u: 'Matters most for Co-60 (s ≈ 1.5–2 cm). Moving the collimator closer to the patient reduces it.'},
  {n: 'Flatness', f: String.raw`F=100\,\frac{D_{max}-D_{min}}{D_{max}+D_{min}}`,
   w: [[String.raw`D_{max},\,D_{min}`, 'maximum and minimum dose in the central 80% of the field']],
   u: 'Specifications are typically within 3% at 10 cm depth, and QA tracks the change from baseline (TG-142: ±1%). FFF beams use unflatness and slope instead.'},
  {n: 'Symmetry (point difference)', f: String.raw`S=100\,\max\left|\frac{D(x)-D(-x)}{D_{CAX}}\right|`,
   w: [[String.raw`D(x),\,D(-x)`, 'doses at points mirrored about the axis'], [String.raw`D_{CAX}`, 'central-axis dose']],
   u: 'Evaluated within the flattened region. Other protocols use the ratio of areas under the two halves.'}
],

mu: [
  {n: 'MU for a fixed-SSD set-up', f: String.raw`MU=\frac{D}{\dot D_0\,S_c\,S_p\,(PDD/100)\,WF\,TF}`,
   w: [[String.raw`D`, 'prescribed dose at depth'], [String.raw`\dot D_0`, 'reference output (cGy/MU)'], [String.raw`WF,\,TF`, 'wedge and tray factors']],
   u: 'Add an inverse-square correction if the calibration distance is not at the extended SSD point used.'},
  {n: 'MU for an isocentric set-up', f: String.raw`MU=\frac{D}{\dot D_0\,S_c\,S_p\,TMR\,WF\,TF\,(SCD/SAD)^2}`,
   w: [[String.raw`SCD`, 'source-to-calibration-point distance'], [String.raw`SAD`, 'source-to-axis distance']],
   u: 'S_c uses the collimator field size; S_p and TMR use the field size at the isocentre. The (SCD/SAD)² term is 1 when calibration is at the isocentre.'}
],

isodose: [
  {n: 'Wedge angle for a wedged pair', f: String.raw`\theta_{wedge}=90^\circ-\frac{\phi}{2}`,
   w: [[String.raw`\phi`, 'hinge angle between the beam axes']],
   u: 'Two beams at 90° to each other need 45° wedges, with the thick ends together.'},
  {n: 'Wedge factor', f: String.raw`WF=\frac{D_{wedged}}{D_{open}}`,
   w: [[String.raw`D_{wedged},\,D_{open}`, 'doses on the central axis at the same depth and MU']],
   u: 'Depends on depth and field size, so measure it under the conditions used.'}
],

hetero: [
  {n: 'CT number', f: String.raw`HU=1000\,\frac{\mu-\mu_{water}}{\mu_{water}}`,
   w: [[String.raw`\mu`, 'attenuation coefficient of the voxel']],
   u: 'Water is 0 HU and air is −1000 HU. The planning system converts HU to electron density with a calibration curve measured on your scanner.'},
  {n: 'Effective (radiological) depth', f: String.raw`d_{eff}=\sum_i \rho_{e,i}\,t_i`,
   w: [[String.raw`\rho_{e,i}`, 'relative electron density of layer i'], [String.raw`t_i`, 'thickness of layer i']],
   u: 'Corrects primary attenuation only. It ignores the lateral change in scatter.'},
  {n: 'Ratio-of-TAR correction', f: String.raw`CF=\frac{TAR(d_{eff},r_d)}{TAR(d,r_d)}`,
   w: [[String.raw`d`, 'physical depth']],
   u: 'Above 1 behind lung and below 1 behind bone. Least accurate close to interfaces and in small fields where electronic equilibrium fails.'}
],

volumes: [
  {n: 'CTV-to-PTV margin (van Herk)', f: String.raw`M_{PTV}=2.5\,\Sigma+0.7\,\sigma`,
   w: [[String.raw`\Sigma`, 'standard deviation of systematic errors'], [String.raw`\sigma`, 'standard deviation of random errors']],
   u: 'Ensures that 90% of patients receive at least 95% of the dose to the CTV. Systematic errors weigh far more than random ones.'},
  {n: 'Combining independent errors', f: String.raw`\Sigma=\sqrt{\textstyle\sum_i\Sigma_i^2},\qquad \sigma=\sqrt{\textstyle\sum_i\sigma_i^2}`,
   w: [[String.raw`\Sigma_i,\,\sigma_i`, 'individual error sources (set-up, motion, delineation…)']],
   u: 'Add independent errors in quadrature, never linearly. Delineation error is purely systematic.'}
],

matching: [
  {n: 'Skin gap for adjacent fields', f: String.raw`S=\frac{L_1}{2}\,\frac{d}{SSD_1}+\frac{L_2}{2}\,\frac{d}{SSD_2}`,
   w: [[String.raw`L_1,\,L_2`, 'field lengths at the surface'], [String.raw`d`, 'depth where the field edges should meet']],
   u: 'The fields abut at depth d; above it lies a cold triangle, below it an overlap.'},
  {n: 'Collimator rotation for divergence', f: String.raw`\theta_{coll}=\arctan\frac{L_2/2}{SSD_2}`,
   w: [[String.raw`L_2`, 'length of the field whose divergence is matched']],
   u: 'Used in craniospinal and breast–supraclavicular matching. A couch rotation removes divergence in the other plane.'}
],

electrons: [
  {n: 'Depth rules of thumb', f: String.raw`R_{90}\approx\frac{E}{3.2},\quad R_{80}\approx\frac{E}{2.8},\quad R_p\approx\frac{E}{2}\ \ \text{(cm)}`,
   w: [[String.raw`E`, 'nominal beam energy (MeV)'], [String.raw`R_p`, 'practical range']],
   u: 'Choose the energy so that the target lies within R₉₀. Valid in water; scale by electron density for other tissues.'},
  {n: 'Mean energy at the surface', f: String.raw`\bar E_0=2.33\,R_{50}`,
   w: [[String.raw`R_{50}`, 'depth of 50% dose (cm)']],
   u: 'Gives the mean energy in MeV at the phantom surface.'},
  {n: 'Mean energy at depth (Harder)', f: String.raw`\bar E_z=\bar E_0\left(1-\frac{z}{R_p}\right)`,
   w: [[String.raw`z`, 'depth'], [String.raw`R_p`, 'practical range']],
   u: 'Electrons lose energy roughly linearly with depth, about 2 MeV per cm in water.'}
],

brachy: [
  {n: 'TG-43 dose rate (line source)', f: String.raw`\dot D(r,\theta)=S_K\,\Lambda\,\frac{G_L(r,\theta)}{G_L(r_0,\theta_0)}\,g_L(r)\,F(r,\theta)`,
   w: [[String.raw`S_K`, 'air-kerma strength (U)'], [String.raw`\Lambda`, 'dose-rate constant (cGy h⁻¹ U⁻¹)'], [String.raw`G_L`, 'geometry function'], [String.raw`g_L(r)`, 'radial dose function'], [String.raw`F(r,\theta)`, 'anisotropy function'], [String.raw`r_0,\theta_0`, 'reference point: 1 cm, 90°']],
   u: 'Assumes an infinite water medium. Doses near the skin, lung or applicator shields are overestimated.'},
  {n: 'Air-kerma strength', f: String.raw`S_K=\dot K_{air}(d)\,d^2`,
   w: [[String.raw`\dot K_{air}(d)`, 'air-kerma rate in vacuum at distance d'], [String.raw`1\,\text{U}`, String.raw`\(1\ \mu\text{Gy m}^2\,\text{h}^{-1}=1\ \text{cGy cm}^2\,\text{h}^{-1}\)`]],
   u: 'The quantity on the source certificate. Verify it with a well chamber on arrival.'},
  {n: 'Total dose of a permanent implant', f: String.raw`D_{perm}=\dot D_0\,\tau=1.44\,\dot D_0\,T_{1/2}`,
   w: [[String.raw`\dot D_0`, 'initial dose rate'], [String.raw`\tau`, 'mean life']],
   u: 'For I-125 (T½ = 59.4 d) a 145 Gy prostate implant needs an initial dose rate of about 7 cGy/h.'}
],

hdr: [
  {n: 'Dose from dwell positions', f: String.raw`D(P)=\sum_i t_i\,\dot D_i(r_i)`,
   w: [[String.raw`t_i`, 'dwell time at position i'], [String.raw`\dot D_i(r_i)`, 'dose rate from that position at point P']],
   u: 'Optimization adjusts the t_i. Dwell times scale with 1/S_K, so they lengthen as the source decays.'}
],

shielding: [
  {n: 'Primary barrier transmission', f: String.raw`B=\frac{P\,d^2}{W\,U\,T}`,
   w: [[String.raw`P`, 'shielding design goal (Sv/week)'], [String.raw`d`, 'distance from the target to the point (m)'], [String.raw`W`, 'workload (Gy/week at 1 m)'], [String.raw`U`, 'use factor'], [String.raw`T`, 'occupancy factor']],
   u: 'NCRP 151 design goals: P = 0.1 mSv/week for controlled and 0.02 mSv/week for uncontrolled areas. Check your national regulations, which may be stricter.'},
  {n: 'Leakage barrier transmission', f: String.raw`B_L=\frac{1000\,P\,d^2}{W\,T}`,
   w: [[String.raw`1000`, 'inverse of the 0.1% head leakage limit']],
   u: 'No use factor: leakage reaches every direction. Combine with patient scatter for the full secondary barrier.'},
  {n: 'Number of tenth-value layers', f: String.raw`n=-\log_{10}B`,
   w: [[String.raw`B`, 'required transmission']],
   u: 'Round up and add one HVL when two secondary components need similar thicknesses.'},
  {n: 'Barrier thickness', f: String.raw`t=TVL_1+(n-1)\,TVL_e`,
   w: [[String.raw`TVL_1`, 'first tenth-value layer'], [String.raw`TVL_e`, 'equilibrium tenth-value layer']],
   u: 'The first TVL is larger because the beam hardens as it enters the barrier.'}
],

qa: [
  {n: 'Gamma index', f: String.raw`\gamma(\vec r_m)=\min_{\vec r_c}\sqrt{\frac{|\vec r_c-\vec r_m|^2}{\Delta d^2}+\frac{\left(D_c(\vec r_c)-D_m(\vec r_m)\right)^2}{\Delta D_M^2}}`,
   w: [[String.raw`\Delta d`, 'distance-to-agreement criterion (e.g. 2 mm)'], [String.raw`\Delta D_M`, 'dose-difference criterion (e.g. 3%)'], [String.raw`D_m,\,D_c`, 'measured and calculated doses']],
   u: 'A point passes when γ ≤ 1. TG-218 recommends 3%/2 mm with global normalization and a 95% pass rate as the universal tolerance.'}
],

algorithms: [
  {n: 'Convolution–superposition', f: String.raw`D(\vec r)=\int T(\vec r^{\,\prime})\,K(\vec r-\vec r^{\,\prime})\,d^3r'`,
   w: [[String.raw`T`, 'TERMA: total energy released per unit mass'], [String.raw`K`, 'energy-deposition (dose) kernel']],
   u: 'Superposition scales the kernel by density along each path, which models electron transport in lung far better than pencil-beam methods.'},
  {n: 'Monte Carlo statistical uncertainty', f: String.raw`\sigma_{MC}\propto\frac{1}{\sqrt N}`,
   w: [[String.raw`N`, 'number of simulated histories']],
   u: 'Halving the noise needs four times as many histories, and four times the computing time.'}
],

imrt: [
  {n: 'Quadratic objective function', f: String.raw`f(\vec w)=\sum_{i\in T}(D_i-D_p)^2+\sum_{j}\lambda_j\max(0,D_j-D_{lim})^2`,
   w: [[String.raw`\vec w`, 'beamlet weights'], [String.raw`D_p`, 'prescribed target dose'], [String.raw`D_{lim}`, 'organ-at-risk limit'], [String.raw`\lambda_j`, 'importance weight']],
   u: 'Only overdoses of an organ at risk are penalized. Raising λ trades target coverage for sparing.'},
  {n: 'Dose from beamlet weights', f: String.raw`D_i=\sum_k A_{ik}\,w_k`,
   w: [[String.raw`A_{ik}`, 'dose to voxel i per unit weight of beamlet k (dose-influence matrix)']],
   u: 'The optimizer works on this linear model; leaf sequencing then turns the ideal fluence into deliverable MLC shapes.'}
],

dvh: [
  {n: 'Homogeneity index (ICRU 83)', f: String.raw`HI=\frac{D_{2\%}-D_{98\%}}{D_{50\%}}`,
   w: [[String.raw`D_{x\%}`, 'dose received by at least x% of the target volume']],
   u: '0 means perfectly uniform. D₂% replaces the maximum dose and D₉₈% the minimum, because single points are unreliable.'},
  {n: 'Paddick conformity index', f: String.raw`CI_{Paddick}=\frac{TV_{PIV}^2}{TV\cdot PIV}`,
   w: [[String.raw`TV`, 'target volume'], [String.raw`PIV`, 'volume enclosed by the prescription isodose'], [String.raw`TV_{PIV}`, 'target volume inside the prescription isodose']],
   u: '1 is ideal. It penalizes both missing the target and irradiating healthy tissue.'},
  {n: 'Gradient index', f: String.raw`GI=\frac{PIV_{50\%}}{PIV}`,
   w: [[String.raw`PIV_{50\%}`, 'volume enclosed by half the prescription isodose']],
   u: 'Measures how fast the dose falls off outside the target. Lower is better; about 3 is typical for good radiosurgery plans.'}
],

protons: [
  {n: 'Range–energy relation (Bragg–Kleeman)', f: String.raw`R=\alpha\,E^{p},\qquad \alpha\approx0.0022\ \text{cm MeV}^{-p},\ p\approx1.77`,
   w: [[String.raw`R`, 'range in water (cm)'], [String.raw`E`, 'initial proton energy (MeV)']],
   u: 'A 150 MeV beam reaches about 16 cm. Range uncertainty (about 3.5% + 1 mm) comes mostly from converting CT numbers to stopping power.'},
  {n: 'RBE-weighted dose', f: String.raw`D_{RBE}=1.1\times D_{phys}`,
   w: [[String.raw`D_{phys}`, 'physical dose (Gy)'], [String.raw`D_{RBE}`, 'dose in Gy(RBE)']],
   u: 'A clinical convention. RBE actually rises towards the distal end of the Bragg peak, which can extend the biological range by a few mm.'}
],

lq: [
  {n: 'Cell survival (linear–quadratic)', f: String.raw`S=e^{-n(\alpha d+\beta d^2)}`,
   w: [[String.raw`n`, 'number of fractions'], [String.raw`d`, 'dose per fraction (Gy)'], [String.raw`\alpha,\,\beta`, 'linear and quadratic coefficients']],
   u: 'Assumes full repair between fractions. Less reliable above about 8–10 Gy per fraction.'},
  {n: 'Biologically effective dose', f: String.raw`BED=n\,d\left(1+\frac{d}{\alpha/\beta}\right)`,
   w: [[String.raw`\alpha/\beta`, 'about 10 Gy for most tumours and early effects, about 3 Gy for late effects']],
   u: 'Compare schedules with the same α/β only. Always state which α/β you used.'},
  {n: 'Equivalent dose in 2 Gy fractions', f: String.raw`EQD2=\frac{BED}{1+2/(\alpha/\beta)}=n\,d\,\frac{d+\alpha/\beta}{2+\alpha/\beta}`,
   w: [[String.raw`EQD2`, 'total dose in 2 Gy fractions with the same effect']],
   u: 'The common currency for comparing schedules and summing re-irradiation doses.'},
  {n: 'BED with repopulation', f: String.raw`BED=n\,d\left(1+\frac{d}{\alpha/\beta}\right)-\frac{\ln 2\,(T-T_k)}{\alpha\,T_p}`,
   w: [[String.raw`T`, 'overall treatment time (days)'], [String.raw`T_k`, 'kick-off time of accelerated repopulation (≈ 21–28 d)'], [String.raw`T_p`, 'potential doubling time']],
   u: 'Applies for T > T_k. Explains why treatment gaps in head-and-neck cancer cost about 0.5–1 Gy per day.'}
],

tcp: [
  {n: 'Poisson TCP', f: String.raw`TCP=e^{-N_0\,S}`,
   w: [[String.raw`N_0`, 'initial number of clonogens'], [String.raw`S`, 'surviving fraction']],
   u: 'Control means no surviving clonogen. Each extra decade of cell kill matters only near the steep part of the curve.'},
  {n: 'Logistic dose–response', f: String.raw`P(D)=\frac{1}{1+(D_{50}/D)^{4\gamma_{50}}}`,
   w: [[String.raw`D_{50}`, 'dose for 50% response'], [String.raw`\gamma_{50}`, 'normalized slope at D₅₀']],
   u: 'γ₅₀ = 2 means a 1% dose increase raises the probability by about 2 percentage points near D₅₀.'},
  {n: 'Generalized equivalent uniform dose', f: String.raw`gEUD=\left(\sum_i v_i\,D_i^{1/n}\right)^n`,
   w: [[String.raw`v_i`, 'fractional volume receiving dose D_i'], [String.raw`n`, 'volume-effect parameter (a = 1/n)']],
   u: 'n near 1: parallel organ (mean dose matters, e.g. lung, parotid). n near 0: serial organ (maximum dose matters, e.g. spinal cord).'},
  {n: 'Uncomplicated control', f: String.raw`P_+=TCP\,(1-NTCP)`,
   w: [[String.raw`NTCP`, 'normal-tissue complication probability']],
   u: 'Assumes control and complication are independent. Its peak marks the dose with the best therapeutic ratio.'}
]

};
