# Looks

Pick one. Put the product's own brand colours in; keep the brightness and the amount of colour. All values were sampled from finished films. `F.theme` holds the colours, `F.glow(base,[...])` the background.

General: about 60% of the newest films are light. Colour is calm: most of the frame is near-white or near-black, and strong colour covers a small area. Corners are large and round, lines are hairlines, shadows are soft and tinted with the brand colour (grey in the flat look), never hard black.

## 1. Soft glow light (safe default)
- Base #f4f6fa. One large glow in a pale brand tint, about #c3ccf6, at the top or behind the subject; stronger (#9bb0f1 at the top) on title scenes. A faint white dot grid.
- Text #1e2226, brand blue #4369da, good #b7ff82, bad #d6195d, dark pills #1f2326, cards #f8f8f8 to white.
- `F.glow("#f5f6f8",[{x:.5,y:0,rx:.4,ry:.5,c:"#c3ccf6"}])`
- Other brands: mint #effafc to #a5ecce with titles #003025; mint-white #f8fff7 with lime #82f784 and dark green #09332f.

## 2. Flat grey (serious B2B, lots of UI)
- Base #eeeeee or #f3f3f3, no glow. Text #000000, one accent such as #0790fb. White cards with soft grey shadows. Colour comes from real screens and product photos. A brand-tint glow only round the main window.

## 3. Deep dark (security, infrastructure, AI)
- Base #020419 to #03051a (navy, never pure black), or neutral #0a0a0a to #101010.
- One big soft light, centre on or beyond the frame edge: violet #28245f, blue #212f70, or the brand colour. It is gone after about 40% of the width.
- Move the light with the story: top = what you see, bottom = underneath, centre = the problem.
- Panels do not glow: near-black fill, hairline edge, light behind them. Text is white; the glow is a separate blurred shape behind it. New letters are cyan or brand tint.
- Very large hairline circles drifting slowly behind give depth.
- `F.glow("#04051a",[{x:.5,y:1.05,rx:.3,ry:.45,c:"#28245f"}])`
- Theme: `Object.assign(F.theme,{text:"#ffffff",brand:"#7b6cff",tint:"#5a4fd0",good:"#3ddc97",bad:"#ff2e63",dark:"#15131c",card:"#14121b",line:"#2b2838",soft:"#8d889c"})`. New letters: `hot:"#7fe9ff"` or a pale brand tint.
- Warm brands (amber, orange, red): a glow in the brand colour turns muddy on black. Use a much darker version of it (amber #ffb020: glow about #5a3206) and keep the full colour for the object itself.

## 4. Dark and light, with a meaning
- Dark = problem, or work done unseen. Light = answer, product, control. Decide once, keep it.
- Black #0d1114 with a teal glow #162a2b to #218078, against pale #e4faf7; or #0a0a0a with navy #262255 against #f5f5f5.
- 4 to 8 switches in a minute at most. Something bright must cross each one (ball, card, glow).

## 5. Strong gradient, text first
- Brand red #ed293d, peach #faded3, corners #110303, between empty #f2f2f2 scenes. The gradient never stops moving: move the glow centres slowly in `F.glow`.
- White text on the gradient, black on light, coloured text only on empty grey. Few objects. UI arrives late, on glass cards.
- Good when there is little UI to show.

## 6. Real rooms
- Calm, low-colour photo of a room, desk or wall with a window shadow (cream #f1eee5, slate #96a4ad). One strong brand colour in it, and it belongs to the product.
- UI floats in front, flat and front-on, or stands on a monitor and spills over its edge.
- Needs real or licensed photos. Without them use a plain wall: cream base plus two soft slate glows.

## Type
- One sans family for titles. Bold and tight (Inter 700, spacing -0.025 em) is the most common; medium Poppins or Plus Jakarta Sans for a softer brand. A mono font only for code, IDs, addresses.
- Text height, first line top to bottom, as a share of the frame: centred title 7.5-9%, title above UI 5%, over photos 7%, giant single word 20-30%. In the toolkit: size 58-64, 40-46, 54, 170-220.
- Labels at 15-20 px in the 1280 space, UI text at least 9 px and only as texture; what must be read is at least 14 px.

## Do not
Rainbow gradients, neon outlines, glass everywhere, grey-black shadows, more than two strong colours, emoji as icons, stock 3D characters.
