---
title: "Topological Protection in Skyrmions: How Strong Is It?"
description: "Atomistic simulations of magnetic skyrmions reveal how topology, thermal fluctuations and the dynamics of electrical and magnetic excitations determine their stability."
date: "Dec 25 2026"
repoURL: "https://github.com/rnepal2/spin-textures/tree/360912ab4deb8e7c312a54fbe3ef809194a37214/research/skyrmion-dynamics/meromorphy"
---

Magnetic skyrmions are localized, noncollinear spin textures that can exist in otherwise uniformly magnetized materials. Their small size and resistance to certain perturbations make them attractive for spintronic applications. Much of this interest stems from a property known as topological protection. To understand how robust a skyrmion actually is, it is worth distinguishing the mathematical origin of this protection from the physical mechanisms by which it can be overcome.

## Topological protection

The spins in an isolated skyrmion rotate continuously from the direction of magnetization at its centre to the opposite direction far from the core. If the direction of each spin is mapped onto a unit sphere, the texture covers the sphere once. The signed number of times the sphere is covered is its topological charge, Q. In the convention used here, Q = −1 for the skyrmion and Q = 0 for the uniform ferromagnet.

The skyrmion can be stretched, rotated or displaced without changing Q. For a continuous magnetization field of fixed magnitude and with fixed boundary conditions, there is no smooth deformation that transforms the skyrmion into the uniform ferromagnetic state.

<figure class="not-prose" style="margin:1.5rem 0">
  <video controls muted loop playsinline preload="none" width="1080" height="840" style="display:block;width:100%;height:auto;border-radius:6px" poster="/images/skyrmion-protection/deformation-poster.webp" aria-label="Analytic deformation conserving topological charge">
    <source src="/images/skyrmion-protection/smooth-deformation.mp4" type="video/mp4">
  </video>
  <figcaption style="font-size:.85rem;line-height:1.5;margin-top:.65rem;opacity:.85">Smooth deformation of a skyrmion at fixed boundary conditions. Red and blue indicate the out-of-plane spin components; arrows show in-plane components. The prescribed deformation illustrates topology rather than physical dynamics.</figcaption>
</figure>

Real magnets, however, consist of discrete atomic spins. During collapse, neighbouring spins can become sufficiently misaligned that the continuum description is no longer valid. The [geometric lattice charge](https://doi.org/10.1016/0550-3213(81)90568-X) can then change discontinuously. In a finite film there is also another possibility: the skyrmion can escape through the boundary without unwinding in the interior. Both [annihilation mechanisms](https://doi.org/10.1038/s41598-018-21623-3) have been studied extensively, and distinct microscopic collapse pathways have been [observed experimentally](https://doi.org/10.1038/s41567-020-01101-2). Topology constrains how the texture can be destroyed, but does not specify the energy required or the time it will take.

## Current-driven dynamics

A spin-polarized current can exert a torque on the magnetization and set a skyrmion in motion. In the following atomistic simulations, a 36 ps torque pulse drives a skyrmion out of an open strip, while its charge is conserved in a film with periodic boundaries. Edge effects and heating are important constraints on [current-driven transport in experiments](https://doi.org/10.1038/s41467-024-49976-6).

At sufficiently large torque, even a skyrmion in a periodic film can collapse. At 0 K and a perpendicular bias field of 4 T, a 4 ps damping-like torque pulse of 3.6 T-equivalent leaves the skyrmion intact, whereas 3.7 T-equivalent causes interior annihilation. Conversely, at 4 T-equivalent, increasing the duration from 2 to 3 ps changes the outcome from survival to collapse.

<figure class="not-prose" style="margin:1.5rem 0">
  <video controls muted playsinline preload="none" width="1920" height="1080" style="display:block;width:100%;height:auto;border-radius:6px" poster="/images/skyrmion-protection/transport-poster.webp" aria-label="Torque-driven edge escape and interior collapse in periodic films">
    <source src="/images/skyrmion-protection/transport-and-escape.mp4" type="video/mp4">
  </video>
  <figcaption style="font-size:.85rem;line-height:1.5;margin-top:.65rem;opacity:.85">Torque-driven dynamics at 0 K and 4 T bias: a 36 ps pulse (1 T-equivalent) in open and periodic 48 × 48 lattices, followed by 4 ps pulses (3.5 and 4 T-equivalent) in periodic 64 × 64 lattices. Orange lines mark physical edges in the first comparison and the pulse interval in the second. The time indicator restarts between comparisons.</figcaption>
</figure>

The torque is expressed in magnetic-field-equivalent units; its conversion to current density depends on the material and spin-torque efficiency. These calculations isolate the effect of torque, without Joule heating.

## Magnetic fields and the role of time

A perpendicular magnetic field opposing the core magnetization reduces the size of a skyrmion. In the model studied here, quasistatic relaxation yields collapse at approximately 8.44 T, whereas a transient 4 ps pulse can cause collapse at a peak of 6.454 T from a bias of 4 T. For a single 1.4 ps pulse the threshold rises to approximately 7.40 T. Both pulse width and field strength influence the response, as also found in earlier [atomistic studies of field-driven switching](https://doi.org/10.1038/srep27146).

The effect is particularly evident with successive pulses. For two identical 1.4 ps pulses of 6.5 T, the skyrmion survives when the pulses are separated by 2.5 ps but collapses when the separation is 5 ps. The first pulse induces an oscillation of the skyrmion radius (a breathing mode). At the onset of the second pulse, the surviving skyrmion is expanding and the collapsing one is contracting. Despite having the same Q, the two spin configurations respond differently: the net work done by the field is 44.5 and 98.6 meV, respectively.

<figure class="not-prose" style="margin:1.5rem 0">
  <video controls muted playsinline preload="none" width="1920" height="1080" style="display:block;width:100%;height:auto;border-radius:6px" poster="/images/skyrmion-protection/pulse-poster.webp" aria-label="Skyrmion survival and collapse under identical magnetic-field pulses separated by different intervals">
    <source src="/images/skyrmion-protection/pulse-timing.mp4" type="video/mp4">
  </video>
  <figcaption style="font-size:.85rem;line-height:1.5;margin-top:.65rem;opacity:.85">Two 6.5 T field pulses on a 64 × 64 periodic lattice at 0 K. B is the applied field and R the effective radius inferred from the magnetization deficit. In the longer-gap trajectory, Q changes at approximately 8.49 ps, after the second pulse has ended.</figcaption>
</figure>

The dependence on timing persists over several breathing cycles. At a peak field of 7.25 T, the texture collapses for gaps of 5, 12 and 20 ps but survives for 2.5, 8, 16 and 30 ps. The collapse events occur at selected points during contraction. At a 3.25 ps gap, increasing only the first pulse from 7.25 to 7.30 T prevents annihilation, with the second pulse unchanged at 7.25 T. These results are consistent with theoretical work on [large-amplitude skyrmion breathing and collapse](https://doi.org/10.1103/PhysRevB.101.014418) and the experimental observation of [phase-dependent excitation of breathing modes](https://doi.org/10.1103/PhysRevLett.133.156701).

<figure class="not-prose" style="margin:1.5rem 0">
  <img src="/images/skyrmion-protection/breathing-delay-windows.svg" alt="Damped oscillations of skyrmion radius after a magnetic field pulse, with survival and collapse at selected delays of the second pulse" width="820" style="display:block;width:100%;height:auto;border-radius:6px" loading="eager">
  <figcaption style="font-size:.85rem;line-height:1.5;margin-top:.65rem;opacity:.85">Effective radius following the first of two 1.4 ps pulses at 7.25 T (48 × 48 periodic lattice, 0 K, 4 T bias). The curve is the response to the first pulse alone; blue and pink markers denote survival and collapse, respectively, when a second identical pulse is applied at selected delays.</figcaption>
</figure>

## Thermal fluctuations

At finite temperature, the energy required for annihilation can also be supplied by thermal fluctuations. The same combination of field and torque can therefore lead to different outcomes in repeated simulations. The four maps below show the stability of an initially prepared skyrmion as a function of applied field and torque at temperatures between 0 and 60 K.

<figure class="not-prose" style="margin:1.5rem 0">
  <picture>
    <source media="(max-width: 640px)" srcset="/images/skyrmion-protection/stability-atlas-mobile.png">
    <img src="/images/skyrmion-protection/stability-atlas.svg" alt="Field–torque outcome maps at 0, 20, 40 and 60 K showing skyrmion survival, edge escape and interior collapse" width="820" style="display:block;width:100%;height:auto;border-radius:6px" loading="eager">
  </picture>
  <figcaption style="font-size:.85rem;line-height:1.5;margin-top:.65rem;opacity:.85">A 36 ps field–torque pulse followed by 80 ps recovery at 4 T, on a 48 × 48 lattice periodic along its length and open across its width. Solid lines interpolate deterministic transitions; dashed lines indicate fitted 50% verified-outcome crossovers. Colours blend competing outcome probabilities and fade where the fate of the original core cannot be identified, particularly at 60 K. The maps describe finite-time outcomes, not equilibrium phases.</figcaption>
</figure>

At a field of 5.55 T and torque of 0.2 T-equivalent, five of six original skyrmions survive at 40 K, whereas sixteen of twenty collapse in the interior at 60 K. The other trajectories at these conditions could not be attributed unambiguously. Temperature also modifies the two-pulse experiment: for the short and long gaps at 6.5 T, annihilation occurs in 0 and 10 of 24 trajectories at 20 K, respectively, and in 10 and 20 of 48 at 40 K.

These observations illustrate why practical topological protection cannot be quantified by a single critical field, current or temperature. Stability depends on the microscopic interactions, the available annihilation pathways, the instantaneous spin configuration and the timescale over which it is perturbed and observed.

---

*Simulation details.* The [atomistic spin model](https://github.com/rnepal2/spin-textures/blob/360912ab4deb8e7c312a54fbe3ef809194a37214/src/atomistic.py) includes exchange, interfacial Dzyaloshinskii–Moriya interaction, uniaxial anisotropy and Zeeman energy with parameters inspired by [Pd/Fe/Ir(111)](https://doi.org/10.1038/ncomms9455). Spin dynamics follows the Landau–Lifshitz–Gilbert equation with thermal noise satisfying the fluctuation–dissipation relation. Selected outcomes were checked on lattices up to 96 × 96, with timesteps down to 0.5 fs and independent numerical integrators. The values reported are specific to this model and simulation protocol; they are not experimental switching thresholds.

*Code and numerical evidence.* The [reproducibility package](https://github.com/rnepal2/spin-textures/tree/360912ab4deb8e7c312a54fbe3ef809194a37214/research/skyrmion-dynamics/meromorphy) includes the simulation drivers, data and scripts to regenerate the figures and videos.

*AI use disclosure.* The author conceived the research idea and hypothesis and carried out the research and simulations iteratively with the assistance of OpenAI GPT-6.3 Astra.
