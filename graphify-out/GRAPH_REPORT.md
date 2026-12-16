# Graph Report - wedCard  (2026-12-16)

## Corpus Check
- Corpus is ~17,472 words - fits in a single context window. You may not need a graph.

## Summary
- 286 nodes · 736 edges · 21 communities (15 shown, 6 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 52 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Section & Module Cluster 0
- Section & Module Cluster 1
- Section & Module Cluster 2
- Section & Module Cluster 3
- Section & Module Cluster 4
- Section & Module Cluster 5
- Section & Module Cluster 6
- Section & Module Cluster 7
- Section & Module Cluster 8
- Section & Module Cluster 9
- Section & Module Cluster 10
- Section & Module Cluster 11
- Section & Module Cluster 12
- Section & Module Cluster 13
- Section & Module Cluster 14
- Section & Module Cluster 15
- Section & Module Cluster 16
- Section & Module Cluster 17
- Section & Module Cluster 18
- Section & Module Cluster 19
- Section & Module Cluster 20

## God Nodes (most connected - your core abstractions)
1. `InvitationPage()` - 36 edges
2. `ArchFrame()` - 10 edges
3. `OrnamentDivider()` - 9 edges
4. `CSS Custom Properties Design Token System` - 9 edges
5. `OpeningScene()` - 9 edges
6. `Celebrations Section UI Design (ref-02-celebrations.jpg)` - 8 edges
7. `Reference 03: Travel, Stay & Dress Code Screen` - 8 edges
8. `RSVPForm()` - 8 edges
9. `GettingThereSection()` - 8 edges
10. `InvitationArchCard()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `OrnamentDivider()` --semantically_similar_to--> `Symmetrical Pearl-and-Gold Floral Medallion Ornament Divider`  [INFERRED] [semantically similar]
  src/components/common/OrnamentDivider.jsx → reference/ref-01-opening.jpg
- `InvitationPage()` --conceptually_related_to--> `Tracked Uppercase Serif Location Label ('UDAIPUR')`  [INFERRED]
  src/app/InvitationPage.jsx → reference/ref-01-opening.jpg
- `ArchFrame()` --conceptually_related_to--> `Cusped Mughal Arch Event Vignette Frame`  [INFERRED]
  src/components/common/ArchFrame.jsx → reference/ref-02-celebrations.jpg
- `ArchFrame()` --conceptually_related_to--> `Formal Invitation Arch Card Specification`  [INFERRED]
  src/components/common/ArchFrame.jsx → WEDDING_WEBSITE_BLUEPRINT.txt
- `ArchFrame()` --conceptually_related_to--> `Our Story + Arch Photo Gallery Specification`  [INFERRED]
  src/components/common/ArchFrame.jsx → WEDDING_WEBSITE_BLUEPRINT.txt

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Cusped Mughal Arch Event Vignettes** — reference_ref_02_celebrations_mughal_arch_frame, reference_ref_02_celebrations_vignette_mehendi, reference_ref_02_celebrations_vignette_sangeet, reference_ref_02_celebrations_vignette_wedding [EXTRACTED 1.00]
- **Alternating Celebrations Timeline Sequence (Mehendi, Sangeet, Wedding)** — reference_ref_02_celebrations_vertical_timeline, reference_ref_02_celebrations_event_mehendi, reference_ref_02_celebrations_event_sangeet, reference_ref_02_celebrations_event_wedding [EXTRACTED 1.00]
- **Travel, Stay, Dress Code & Floating Controls Section** — reference_ref_03_travel_dresscode_travel_notes, reference_ref_03_travel_dresscode_where_to_stay, reference_ref_03_travel_dresscode_dress_code_heading, reference_ref_03_travel_dresscode_group_attire_row, reference_ref_03_travel_dresscode_lang_pill, reference_ref_03_travel_dresscode_audio_button [EXTRACTED 1.00]
- **Sheesh Mahal Editorial Design Primitives** — src_components_common_archframe_archframe, src_components_common_goldbutton_goldbutton, src_components_common_monogram_monogram, src_components_common_ornamentdivider_ornamentdivider, src_components_common_scrollreveal_scrollreveal, src_components_common_sectioncontainer_sectioncontainer, src_components_common_sectionheading_sectionheading [EXTRACTED 1.00]
- **Vite Starter Social Brand Icons** — icons_bluesky_icon, icons_discord_icon, icons_github_icon, icons_x_icon [INFERRED 0.90]
- **Wedding Domain Data Contract** — src_app_invitationpage_invitationpage, src_data_invitation_invitation_data, src_data_events_celebration_events, src_data_story_story_data, src_data_dresscode_dress_code_data [INFERRED 0.90]

## Communities (21 total, 6 thin omitted)

### Community 0 - "Section & Module Cluster 0"
Cohesion: 0.08
Nodes (33): OS Reduced Motion Accessibility Policy, Unique SVG ClipPath and Gradient ID Isolation, Sheesh Mahal Starry Night Sky Layered Radial Gradient Backdrop, Polymorphic Action Primitive and Tabnabbing Guard, Phased Full-Page Skeleton Architecture, Centered Brass Diya with Glowing Flame on White Marble Ledge, Ref 01: Opening Hero Card (Sheesh Mahal Wedding Invite), Stacked Metallic Gold Script Typography ('Tanya & Vikram') (+25 more)

### Community 1 - "Section & Module Cluster 1"
Cohesion: 0.08
Nodes (30): dependencies, framer-motion@^15.0.3, lucide-react@^1.93.0, react@^19.3.1, react-dom@^19.3.1, tailwindcss@^4.3.5, @tailwindcss/vite@^4.3.5, devDependencies (+22 more)

### Community 2 - "Section & Module Cluster 2"
Cohesion: 0.22
Nodes (10): ClosingMessage(), EventAttendanceRow(), Footer(), FooterMonogram(), GuestCountControl(), GuestNameInput(), buildWhatsAppMessage(), RSVPForm() (+2 more)

### Community 3 - "Section & Module Cluster 3"
Cohesion: 0.23
Nodes (11): AccommodationInfo(), CountdownVenueSection(), GettingThereSection(), GoogleMapsButton(), MapPreview(), TravelDirections(), VenueDetails(), VenueHeroImage() (+3 more)

### Community 4 - "Section & Module Cluster 4"
Cohesion: 0.13
Nodes (21): Diya Glow Pulse Keyframe Animation (diyaGlowPulse), Diya Flame Flicker Keyframe Animation (flameFlicker), CSS Keyframe Motion Utility Classes, Subtle Vertical Float Keyframe Animation (subtleFloat), Base Layout, No Horizontal Overflow & Gold Focus-Visible Rules, Prefers-Reduced-Motion Accessibility Media Query, Global Stylesheet Entry (Tailwind CSS + Tokens + Animations), Shared Editorial Typography & Gold Gradient Utilities (+13 more)

### Community 5 - "Section & Module Cluster 5"
Cohesion: 0.23
Nodes (8): FamilyIntroduction(), FamilyPortraitCard(), OurFamiliesSection(), ArchPhotoFrame(), CouplePhotoGallery(), GalleryNavigation(), OurStorySection(), StoryMilestone()

### Community 6 - "Section & Module Cluster 6"
Cohesion: 0.21
Nodes (12): Floating Gold Audio Play Button, Dress code Gold Script Heading & Function Colour Hint, Group Traditional Indian Attire Illustration Row, Floating Hindi Language Pill (हिं), Pearl-and-Gold Floral Filigree Divider, Reference 03: Travel, Stay & Dress Code Screen, Udaipur Airport (UDR) & Railway Station Travel Notes, WHERE TO STAY: The Haveli, family wing (+4 more)

### Community 7 - "Section & Module Cluster 7"
Cohesion: 0.36
Nodes (7): Diya(), FlameAnimation(), LightBloom(), OpeningPrompt(), OpeningScene(), OpeningWelcome(), PalaceBackdrop()

### Community 8 - "Section & Module Cluster 8"
Cohesion: 0.26
Nodes (15): Underlined Gold Italic 'Add to calendar' Link Pattern, Bilingual English + Devanagari Event Title Pattern, Color-Coded Script Times (5.00 pm Green, 7.30 pm Purple, 7.00 pm Coral), Celebrations Section UI Design (ref-02-celebrations.jpg), Mehendi / मेहंदी Event (FRI, 12 FEB · 5.00 pm · The garden terrace), Sangeet / संगीत Event (SAT, 13 FEB · 7.30 pm · The darbar hall), Wedding / विवाह Event (SUN, 14 FEB · 7.00 pm · By the lake, with dinner after the pheras), Gold Calligraphic Heading ('The celebrations') (+7 more)

### Community 9 - "Section & Module Cluster 9"
Cohesion: 0.38
Nodes (7): CelebrationTimeline(), EventDescription(), downloadCalendarInvite(), EventMeta(), TimelineEvent(), TimelineEventImage(), TimelineTrack()

### Community 10 - "Section & Module Cluster 10"
Cohesion: 0.44
Nodes (5): DateRevealSection(), ScratchDateCard(), ScratchInstruction(), checkCanvasSupport(), ScratchTile()

### Community 11 - "Section & Module Cluster 11"
Cohesion: 0.49
Nodes (5): CoupleNames(), FamilyNames(), InvitationArchCard(), InvitationCardSection(), InvitationCopy()

### Community 12 - "Section & Module Cluster 12"
Cohesion: 0.53
Nodes (4): ExternalMusicLink(), MusicPlayer(), PlaybackControls(), TrackArtwork()

### Community 13 - "Section & Module Cluster 13"
Cohesion: 0.29
Nodes (8): Vite Favicon Logo (public/favicon.svg), Symbol #bluesky-icon, Symbol #discord-icon, Symbol #documentation-icon, Symbol #github-icon, Symbol #social-icon, Starter Icons SVG Sprite Sheet (public/icons.svg), Symbol #x-icon

### Community 14 - "Section & Module Cluster 14"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

## Knowledge Gaps
- **24 isolated node(s):** `Subtle Vertical Float Keyframe Animation (subtleFloat)`, `React + Vite + Oxlint Starter Template Documentation`, `Timezone-Aware Countdown & Venue Specification`, `Event-Wise Dress Code & Color Swatches Specification`, `Getting There & Where to Stay Specification` (+19 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 37 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `InvitationPage()` connect `Section & Module Cluster 0` to `Section & Module Cluster 2`, `Section & Module Cluster 3`, `Section & Module Cluster 5`, `Section & Module Cluster 6`, `Section & Module Cluster 7`, `Section & Module Cluster 8`, `Section & Module Cluster 9`, `Section & Module Cluster 10`, `Section & Module Cluster 11`, `Section & Module Cluster 12`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `InvitationPage()` (e.g. with `Centered Brass Diya with Glowing Flame on White Marble Ledge` and `Ref 01: Opening Hero Card (Sheesh Mahal Wedding Invite)`) actually correct?**
  _`InvitationPage()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Subtle Vertical Float Keyframe Animation (subtleFloat)`, `React + Vite + Oxlint Starter Template Documentation`, `Timezone-Aware Countdown & Venue Specification` to the rest of the system?**
  _24 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Section & Module Cluster 0` be split into smaller, more focused modules?**
  _Cohesion score 0.07890070921985816 - nodes in this community are weakly interconnected._
- **Why does `ArchFrame()` connect `Section & Module Cluster 0` to `Section & Module Cluster 8`, `Section & Module Cluster 4`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `src_data_invitation_invitation_data` (e.g. with `Monogram()` and `src_data_events_celebration_events`) actually correct?**
  _`src_data_invitation_invitation_data` has 9 INFERRED edges - model-reasoned connections that need verification._
- **Should `Section & Module Cluster 1` be split into smaller, more focused modules?**
  _Cohesion score 0.08266129032258064 - nodes in this community are weakly interconnected._