---
name: Mictlán Eterno
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#ddc1ae'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#a48c7a'
  outline-variant: '#564334'
  surface-tint: '#ffb77d'
  primary: '#ffb77d'
  on-primary: '#4d2600'
  primary-container: '#ff8c00'
  on-primary-container: '#623200'
  inverse-primary: '#904d00'
  secondary: '#ddb7ff'
  on-secondary: '#4a0080'
  secondary-container: '#622599'
  on-secondary-container: '#d1a1ff'
  tertiary: '#c8c6c5'
  on-tertiary: '#313030'
  tertiary-container: '#aba9a9'
  on-tertiary-container: '#3f3e3e'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdcc3'
  primary-fixed-dim: '#ffb77d'
  on-primary-fixed: '#2f1500'
  on-primary-fixed-variant: '#6e3900'
  secondary-fixed: '#f0dbff'
  secondary-fixed-dim: '#ddb7ff'
  on-secondary-fixed: '#2c0050'
  on-secondary-fixed-variant: '#622599'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-xl:
    fontFamily: Newsreader
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  headline-md:
    fontFamily: Newsreader
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 600px
  gutter: 24px
  margin: 32px
  stack-sm: 16px
  stack-md: 32px
  stack-lg: 64px
---

## Brand & Style

The design system is built upon a **Tactile / Skeuomorphic** foundation infused with **Minimalism** to ensure the ancient aesthetic feels contemporary. The brand personality is solemn, mysterious, and deeply rooted in Mexican heritage, evoking the nine levels of the Aztec underworld. It targets an audience that appreciates cultural depth and sophisticated storytelling.

The visual style leverages heavy stone textures and organic paper grains to ground the digital experience in the physical world. Subtle glow effects—simulating the flickering of a ritual candle—provide a mystical atmosphere. High-contrast accents represent the guiding light of the *cempasúchil* flower through the darkness of obsidian. All interactions should feel deliberate, slow, and significant, honoring the journey of the soul.

## Colors

The palette is dominated by the void of the underworld, utilizing a deep obsidian black for the primary canvas. The primary accent, **Cempasúchil Orange**, is reserved for calls to action, sacred highlights, and guiding elements. **Midnight Purple** serves as a secondary atmospheric tone, used for depth, gradients, and mystical overlays.

- **Obsidiana (Neutral):** `#0A0A0A` – The base background, representing the darkness of Mictlán.
- **Tezontle Sombra (Tertiary):** `#1A1A1A` – Used for layered surfaces and container backgrounds.
- **Misticismo (Secondary):** `#4B0082` – Deep purple for subtle glows and depth cues.
- **Flor de Muerto (Primary):** `#FF8C00` – Vibrant orange for critical information and primary buttons.
- **Hueso (Text):** `#E0D7C6` – An off-white, bone-colored neutral for high readability against dark backgrounds.

## Typography

This design system utilizes a sophisticated typographic pairing to bridge the gap between antiquity and modern utility. 

**Newsreader** is the primary choice for headings (*Titulares*). Its elegant serifs and varying weights provide a literary, authoritative quality that feels like etched stone or hand-painted codices. 

**Inter** is used for all body text (*Cuerpo*) and functional labels. Its clean, neutral proportions ensure perfect legibility against complex, textured backgrounds. Large headings should use tighter letter spacing to feel more monolithic, while labels should be slightly tracked out to evoke a sense of ritualistic spacing.

## Layout & Spacing

The layout follows a **Fixed Grid** model, centered within the viewport to mimic the structure of a formal physical invitation or a sacred scroll. The content is constrained to a maximum width of 600px to maintain focus and intimacy.

Spacing follows an 8px rhythm, but utilizes generous "stack" values (32px to 64px) to ensure the design feels solemn and unhurried. Wide margins are essential to prevent the textured backgrounds from feeling claustrophobic. Elements should be vertically stacked, prioritizing a linear narrative journey from the top (the invitation) to the bottom (the confirmation).

## Elevation & Depth

Hierarchy is achieved through **Tonal Layers** and **Ambient Shadows**, moving away from standard flat design. 

1.  **Base Layer:** Deep Obsidian (`#0A0A0A`) with a subtle stone texture overlay.
2.  **Surface Layer:** Tezontle (`#1A1A1A`) used for cards or invitation panels, featuring a very fine "inner glow" of Midnight Purple to suggest it is floating in a mystical space.
3.  **Active Elements:** Primary buttons and icons utilize an outer glow (bloom effect) in Cempasúchil Orange, suggesting they are a source of light.

Shadows are not black; they are deep purple tints with high diffusion and low opacity (20-30%) to maintain the "magical" atmosphere without looking muddy.

## Shapes

The design system employs **Sharp (0)** roundedness for all primary UI elements. This choice reflects the angular nature of Aztec stone carvings and the precision of obsidian blades. 

Borders, buttons, and card containers should avoid rounded corners to maintain a sense of permanence and architectural strength. Decorative borders inspired by Aztec fretwork (*Xicalcoliuhqui*) should be used as dividers, maintaining strictly geometric and sharp angles.

## Components

All components must be translated to **Español MX**.

- **Botones (Buttons):** Rectangular with 0px radius. The primary button (*Botón Principal*) is solid Cempasúchil Orange with black text. On hover, it emits a soft orange glow. The secondary button (*Botón Secundario*) is a bone-colored outline with no fill.
- **Tarjetas (Cards):** Stone-textured backgrounds with a thin, 1px Midnight Purple border. Content inside uses *Hueso* colored text.
- **Iconografía (Iconography):** Custom icons inspired by the *Borgia* or *Borbonicus* codices. Icons for "Fecha" (Date), "Ubicación" (Location), and "Confirmar" (RSVP) should look like stylized glyphs.
- **Campos de Entrada (Inputs):** Underlined only (bottom border), evoking a signature line on old paper. Labels appear above in `label-sm` typography.
- **Divisores (Dividers):** Horizontal lines featuring a centered glyph (like a skull or a sun) in the middle, fading out towards the edges.
- **Chips / Etiquetas:** Small, rectangular boxes with Midnight Purple backgrounds used for categories like "Código de Vestimenta" (Dress Code) or "Protocolo".

**Component Text Examples:**
- *Confirmar Asistencia* (RSVP)
- *Ubicación del Mictlán* (Location)
- *Honremos su memoria* (Call to action)
- *Fecha y Hora* (Date and Time)