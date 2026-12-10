# Patchwork landing design

Audience: independent founders and small teams who want evidence that their website's important journeys work.

Direction: a miniature QA workshop. The diorama, agents and example checkout are the visual story; no generic orbital spheres or decorative dashboards.

Palette: porcelain #f5f8fa; ink #172d3d; teal #16776c; mist #dcebe7; orange #ee985f; violet #ae9fda. Agent accents retain their established identities.

Type: locally hosted Space Grotesk for expressive headlines; system sans-serif for body and controls. Large, left-aligned headline; restrained labels.

Layout:
```
brand           product / team / questions      open demo
headline + CTA        interactive 3D workshop
                      selection + camera controls
          five selectable agent roles
workflow steps        working checkout example
evidence / independent verification
FAQ                   final invitation to demo
```

Review: replace generic dark-green cards with a light, open layout; make the workshop the one dominant visual. Use actual procedural 3D geometry and a finite interactive demo, never imply a real website is being tested. Continuous decorative motion has an explicit pause control and respects reduced motion. The detailed prototype stays available unchanged.

Implementation: React 19 and React Three Fiber 9, lazy-loaded 3D module, references for animation frames, scene visibility suspension, limited pixel ratio, HTML equivalents for 3D selection. No third-party scene assets or paid services required.
