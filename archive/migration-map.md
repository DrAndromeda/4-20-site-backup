# Archive migration map (4-20.com.ua → new site)

Source: `archive/cdx-index.txt` (HTML entries with status 200, deduplicated by path; query-string and `:80` variants merged).

- Informational pages: **24** — migrated as neutral educational pages (or already covered by an existing page).
- Commercial/product pages: **212** — NOT migrated as-is: the old site was a shop (fertilizers, growboxes, lamps, seeds). `proposal.md` forbids promotion and selling. Decision needed from the owner (see below).
- Utility pages: **8** — callback forms, thank-you, index redirects: dropped.

## Informational pages

| Old path | New page |
|---|---|
| `/aeroponika.html` | growing/hydroponics (new) |
| `/chto-takoe-anasha.html` | substances/hashish (new) |
| `/chto-takoe-kannabis.html` | about (existing) |
| `/chto-takoe-tgk.html` | cannabinoids/thc (existing) |
| `/gidroponika-marixuanyi.html` | growing/hydroponics (new) |
| `/issledovaniya-obezbolivayushhego-effekta-marixuanyi.html` | medical/pain (new) |
| `/kak-kurit-gashish-i-effekt-ot-gashisha.html` | substances/hashish (new; no usage how-to by design) |
| `/kak-pravilno-prorastit-semena-marixuanyi.html` | growing/seeds-and-germination (existing) |
| `/kak-prorastit-semena-marixuanyi.html` | growing/seeds-and-germination (existing) |
| `/kurenie-marixuanyi.html` | consumption (existing) |
| `/lechenie-marixuanoj.html` | medical (existing) |
| `/luchshie-seed-banki-mira.html` | NOT migrated: seed-bank promotion |
| `/luchshie-sorta-konopli.html` | strains (existing, names unreliable) |
| `/polza-marixuanyi.html` | medical (existing) |
| `/razlichiya-mezhdu-tgk-i-kbd.html` | cannabinoids/thc-vs-cbd (new) |
| `/sativa-indika.html` | strains (existing) |
| `/slabopaxnushhie-sorta-marixuanyi.html` | strains (existing) |
| `/sposobyi-upotrebleniya-marixuanyi.html` | consumption (existing) |
| `/vliyanie-marixuanyi-na-organizm.html` | medical/health-effects (new) |
| `/vred-ot-marixuanyi.html` | medical/health-effects (new) |
| `/vyirashhivanie-konopli-v-domashnix-usloviyax.html` | growing/indoor-equipment (new) |
| `/vyirashhivanie-marixuanyi-v-otkryitom-grunte.html` | growing/outdoor (new) |
| `/vyirashhivanie-marixuanyi.html` | growing (existing) |
| `/zakon-za-vyirashhivanie-marixuanyi.html` | law/ukraine (existing) |

## Utility pages (dropped)

- `/`
- `/airdome-dlya-kornej.html`
- `/blagodarim-za-obrashhenie.html`
- `/cannashop`
- `/cdn-cgi/l/email-protection`
- `/find.html`
- `/index.php`
- `/zakazat-obratij-zvonok.html`

## Commercial pages (212) — decision: rewrite as neutral guides

Owner decision (Dec 2026): the shop pages are NOT migrated as shop pages. Their categories become neutral, brand-free, price-free educational guides in 5 languages:

| Old shop category | New guide |
|---|---|
| Growboxes (several series) | `growing/grow-tents` |
| Ballasts, reflectors, CFL/HPS lamps, lighting accessories | `growing/lighting-and-ballasts` (+ existing `growing/indoor-equipment`) |
| Fans, carbon filters, cool tubes, climate controllers | `growing/ventilation-and-filtration` |
| Fertilizers (all brands), stimulators, pH/EC meters | `growing/nutrients-and-ph` |
| Substrates (coco, rockwool, clay pebbles, soil) | `growing/substrates` |
| Drip / self-watering systems | `growing/irrigation-systems` |
| Hydroponic and aeroponic systems | `growing/hydroponics` (existing) |
| Plant protection products | `growing/pest-and-disease-management` |
| Cloning gels, propagation boxes | `growing/propagation-and-cloning` |
| Seeds (feminized, autoflowering) | `strains/autoflowering-and-feminized` (no seed banks, no sales) |

Individual product pages (brands, models, prices) are intentionally dropped.

Full list of dropped product URLs:

- `/aksessuaryi-dlya-osveshheniya-v-groubokse.html`
- `/auto-blue-cheese.html`
- `/auto-bomb.html`
- `/auto-exodus-cheese-cbd.html`
- `/auto-jack-herer.html`
- `/avtoczvetushhie-feminizirovannyie-semena.html`
- `/bak-dlya-vodyi-autopot-flexitank.html`
- `/ballast-eti-control-gear-hps.html`
- `/ballast-eti-control-gear.html`
- `/ballast-sunmaster-hobby-digital.html`
- `/big-bang-feminised.html`
- `/bio-root-plus-stimulyator-kornevoj-sistemyi.html`
- `/bioponic-mix-kupit-smes-dlya-udobreniya.html`
- `/biostimulyator-diamond-nectar-kupit.html`
- `/biostimulyator-mineral-magis-kupit.html`
- `/blumat-i-sistema-kapelnogo-poliva.html`
- `/boks-dlya-prorashhivaniya-serii-dark-propafator.html`
- `/clonex-mist-sprej-dlya-klonirovaniya-rastishek.html`
- `/cool-tube-proizvoditelya-prima-klima.html`
- `/cool-tube-silver-star-150mm.html`
- `/dlya-prorashhivaniya-i-klonirovaniya.html`
- `/eco-star-cfl-bloom-red-spectrum-2700-k.html`
- `/elektromagnitnyij-ballast-sunmaster.html`
- `/elektronnyij-ballast-lucilu.html`
- `/emkosti-i-gorshki-dlya-vyirashhivaniya-marixuanyi.html`
- `/energetik-plagron-vita-race.html`
- `/energosberegayushhaya-lampa-mammoth-tcl-yellow.html`
- `/energosberegayushhaya-lampa-secret-jardin-tcl-t-neon-6500-k-55-w.html`
- `/feminizirovannyie-semena.html`
- `/gh-cheese-feminised.html`
- `/gidroponnaya-sistema-grow-system-hydro.html`
- `/gidroponnyie-ustanovki-i-sistemyi-dlya-marixuanyi.html`
- `/grouboks-dlya-marixuanyi`
- `/grouboks-dlya-marixuanyi.html`
- `/grouboks-mammoth-pro-240-240-200-sm.html`
- `/grouboks-mammoth-pro-60-60-160-sm.html`
- `/grouboks-mammoth-pro-dark-room.html`
- `/grouboks-mammoth-pro-serii-dark-room.html`
- `/grouboks-mammoth-pro-twin-120.html`
- `/grouboks-mammoth-pro-twin-90.html`
- `/grouboks-mammoth-pro.html`
- `/grouboks-mammoth.html`
- `/grouboks-secret-jardin-dark-room-2.5.html`
- `/grouboks-secret-jardin-serii-cristal-room.html`
- `/grouboks-secret-jardin-serii-dark-street-2.5.html`
- `/grouboks-secret-jardin-serii-lodge-2-v-1.html`
- `/grouboks-secret-jardin-serii-vintage.html`
- `/grouboks-secret-jardin-seriya-hydroshoot.html`
- `/grouboksyi-secret-jardin.html`
- `/guanokalong-extract-organicheskoe-udobrenie.html`
- `/guanokalong-grow-organicheskoe-guano.html`
- `/guanokalong-kalong-bloom-guano-letuchix-myishej.html`
- `/kanalnyij-ventilyator-prima-klima-serii-mes.html`
- `/keramzit-plagron-euro-pebbles.html`
- `/kokos-ugro-pot-na-9-l.html`
- `/kokos-ugro-pure-superior.html`
- `/kokos-v-diskax.html`
- `/kokosovyie-tabletki-ugro-plug.html`
- `/kokosovyij-substrat-coco-tek-premium-coir.html`
- `/kokosovyij-substrat-cocostar-natural-trichoderma.html`
- `/kokosovyij-substrat-gold-label-na-50l.html`
- `/kokosovyij-substrat-ugro-xl-rhiza-70l.html`
- `/kokosovyij-substrat.html`
- `/kompleks-guanokalong-guano-letuchix-myishej.html`
- `/komplekt-udobrenij-floraduo-kupit-v-kieve.html`
- `/konoplyanyij-protein.html`
- `/kubik-mineralnoj-vatyi-grodan-cubo-rockwool.html`
- `/kubiki-mineralnoj-vatyi-grodan-v-kasete.html`
- `/kubiki-minvatyi-grodan-cubo-rockwool-200-shtuk.html`
- `/kultub-econo-hood-xtra-cool-150mm.html`
- `/kultub.html`
- `/kupit-avtoczvetushhie-semena-marixuanyi-v-ukraine.html`
- `/kupit-bio-bud-serii-general-organics.html`
- `/kupit-bio-protect-dlya-zashhityi-rastenij.html`
- `/kupit-bio-thrive-bloom-serii-general-organics.html`
- `/kupit-bio-thrive-grow-organicheskoe-udobrenie.html`
- `/kupit-cooltube-i-produvnoj-svetilnik.html`
- `/kupit-flora-bloom-udobrenie-ghe.html`
- `/kupit-flora-duo-proizvoditel-ghe.html`
- `/kupit-flora-gro-udobrenie-flora-series.html`
- `/kupit-flora-kleen-dlya-ochishheniya-ot-soli.html`
- `/kupit-flora-micro-hard-water-v-ukraine.html`
- `/kupit-flora-micro-slow-water.html`
- `/kupit-flora-nova-bloom-s-dostavkoj.html`
- `/kupit-flora-nova-grow-udobrenie-ghe.html`
- `/kupit-flora-nova-mineralno-organicheskie-udobreniya.html`
- `/kupit-flora-nova-tripack-komplekt-dlya-vyirashhivaniya.html`
- `/kupit-go-box-ghe-v-ukraine.html`
- `/kupit-lampu-mammoth-tcl-blue-sky-cutting.html`
- `/kupit-plagron-mighty-neem-zashhita-ot-nasekomyix.html`
- `/kupit-plagron-pk-13-14-v-ukraine.html`
- `/kupit-powder-feeding-calcium-dlya-nasyishheniya-kalcziem.html`
- `/kupit-powder-feeding-grow-dlya-vegetaczii.html`
- `/kupit-powder-feeding-hybrids-v-ukraine.html`
- `/kupit-powder-feeding-long-flowering.html`
- `/kupit-powder-feeding-short-flowering.html`
- `/kupit-torfyanyie-tabletki-ellepress.html`
- `/kupit-tripack-flora-slow-water.html`
- `/kupit-udobrenie-bio-weed-serii-general-organics.html`
- `/kupit-vio-roots-ghe-v-ukraine.html`
- `/lampa-advanced-star-pro-na-dva-spektra.html`
- `/lampa-advanced-star-pro-star-cfl-blue-6400-k.html`
- `/lampa-advanced-star-pro-star-cfl-red-2100-k.html`
- `/lampa-dnat-elektrox-super-bloom-hps.html`
- `/lampa-dnat-general-electric-lucalox-psl.html`
- `/lampa-dnat-philips-master-green-power-cg.html`
- `/lampa-led-par-light.html`
- `/lampa-luxlight-dnat-luxelite-plant-fx.html`
- `/lampa-mgl-elektrox-super-grow-dlya-vegetaczii.html`
- `/lampa-philips-hpi-t-plus-mgl.html`
- `/lampa-s-dvojnyim-spektrom-sunmaster-dual.html`
- `/lampa-s-dvumya-gorelkami-elektrox-super-dual-hps.html`
- `/lampa-secret-jardin-tcl-t-neon-dlya-czveteniya.html`
- `/lampa-sunmaster-cool-deluxe-mgl.html`
- `/lampa-sylvania-groxpress-shp-t-dnat.html`
- `/lampyi-dlya-vyirashhivaniya-marixuanyi.html`
- `/lampyi-dnat-esl-mgl-dlya-rastenij.html`
- `/lampyi-i-cooltube.html`
- `/led-svetilnik-sonlight-hyperled-g3.html`
- `/led-svetilniki.html`
- `/mineralnaya-vata-grodan-classic-forte.html`
- `/mineralnaya-vata-speedgrow-basic-startblock.html`
- `/mineralnaya-vata.html`
- `/natrievaya-lampa-gib-lighting-pure-bloom.html`
- `/oborudovanie-dlya-vyirashhivaniya-marixuanyi.html`
- `/otrazhatel-adjust-a-wings-enforcer.html`
- `/otrazhatel-ak-47-parabolic.html`
- `/otrazhatel-azerwing-vega-miro-la55-v-86.html`
- `/otrazhatel-azerwing-vega-miro-la55-v.html`
- `/otrazhatel-azerwing-vega-miro-na-dva-czokolya.html`
- `/otrazhatel-daisy-umbrella-firmyi-secret-jardin.html`
- `/otrazhatel-daisy-umbrella-secret-jardin.html`
- `/otrazhatel-diamond-reflector-large-kvadratnoj-formyi.html`
- `/otrazhatel-prima-klima-euro-reflector.html`
- `/otrazhatel-prima-klima-serii-euro-reflector-stucco.html`
- `/otrazhateli.html`
- `/ph-metryi-i-priboryi-izmereniya.html`
- `/plagron-cocos-a-i-b-dlya-kokosovogo-substrata.html`
- `/plagron-green-sensation-kupit-v-ukraine.html`
- `/plagron-hydro-a-b-dlya-gidroponnyix-sistem.html`
- `/plagron-terra-bloom-kupit-v-gorode-kiev.html`
- `/plagron-terra-grow-dlya-udobreniya-pochvyi-i-grunta.html`
- `/pochvennaya-smes-gold-label-special-mix-light.html`
- `/poddon-dlya-sistemyi-gidroponiki.html`
- `/podvesnoj-ventilyator-monkey-fan-ot-secret-jardin.html`
- `/pokritosemennie-15.html`
- `/pra-epra-ballastyi.html`
- `/pressovannyij-kokosovyij-briket-na-5-kg.html`
- `/prima-klima-serii-euro-reflector-vega-miro-9.html`
- `/produvnoj-otrazhatel-cisdouble-super-cool-2-lamps.html`
- `/produvnoj-svetilnik-og-hood-air-cool.html`
- `/produvnoj-svetilnik-spundik-proizvoditel-prima-klima.html`
- `/propagator-dlya-prorashhivaniya-semyan-secret-jardin.html`
- `/prostaya-lampa-dnat-bez-logotipa.html`
- `/ripen-byistryij-proczess-sozrevaniya.html`
- `/semena-marixuanyi.html`
- `/seriya-udobrenij-advanced-hydroponics-of-holland.html`
- `/sistema-aeroponiki-aero-1m2.html`
- `/sistema-autopot-i-aquapot.html`
- `/sistema-gidroponiki-self-watering.html`
- `/sistema-poliva-auto-pot-1-module.html`
- `/sistema-reversivnoj-kapli.html`
- `/sistemyi-poliva.html`
- `/sonlight-hyperled-g3-na-405w.html`
- `/sredstvo-smc-plus-zashhita-ot-nasekomyix.html`
- `/stimulyator-bio-bloom-ghe-kupit-v-ukraine.html`
- `/substrat-gold-label-special-mix.html`
- `/substratyi-dlya-prorashhivaniya-i-rosta.html`
- `/substratyi-zemli-i-keramzit.html`
- `/sushilka-dark-dryer-na-90sm.html`
- `/svetilnik-dlya-tcl-neon-mammoth-lamp.html`
- `/svetodiodnyij-led-svetilnik-secret-jardin-blooming.html`
- `/svetodiodnyij-svetilnik-secret-jardin-tled-growing.html`
- `/tekstilnyij-meshok-super-root-pot.html`
- `/torfyanyie-tabletki-fertiss-v-kassete.html`
- `/tripack-flora-hard-water-kupit-v-ukraine.html`
- `/udobrenie-advanced-hydroponics-final-solution.html`
- `/udobrenie-advanced-hydroponics-grow.html`
- `/udobrenie-advanced-hydroponics-micro.html`
- `/udobrenie-advanced-hydroponics-of-holland-bloom.html`
- `/udobrenie-advanced-hydroponics-root-stimulator.html`
- `/udobrenie-aquaburst-dlya-uluchsheniya-poliva-pochvyi.html`
- `/udobrenie-bio-worm-korpolityi-chervej.html`
- `/udobrenie-diamond-black.html`
- `/udobrenie-flora-coco-bloom.html`
- `/udobrenie-flora-coco-grow-dlya-kokosovogo-substrata.html`
- `/udobrenie-formulex-growth-technology.html`
- `/udobrenie-growth-bloom-excellarator.html`
- `/udobrenie-guanokalong-granule.html`
- `/udobrenie-maxi-series-bloom-suxoj-konczentrat.html`
- `/udobrenie-maxi-series-grow-suxoj-konczentrat.html`
- `/udobrenie-urtica-serii-general-organics.html`
- `/udobreniya-dlya-marixuanyi.html`
- `/udobreniya-ghe-general-hydroponics.html`
- `/udobreniya-growth-technology.html`
- `/udobreniya-plagron-kupit-v-ukraine.html`
- `/udobreniya-serii-flora-duo-proizvoditelya-ghe.html`
- `/udobreniya-serii-flora-series-proizvoditelya-ghe.html`
- `/udobreniya-serii-general-organics.html`
- `/udobreniya-serii-powder-feeding.html`
- `/ugolnyie-filtryi-phresh-filters.html`
- `/ugolnyij-filtr-dlya-grouboksa.html`
- `/ugolnyij-filtr-prima-klima-eco-line.html`
- `/ugolnyij-filtr-prima-klima-industry-line.html`
- `/ukorenitel-clonex-gel-kloneks.html`
- `/ventilyator-blauberg-turbo.html`
- `/ventilyator-prima-klima-serii-blue-line.html`
- `/ventilyator-prima-klima-temp-control.html`
- `/ventilyator-soler-palau-serii-td-silent.html`
- `/ventilyatoryi-dlya-grouboksa.html`
- `/ventilyatoryi-i-filtryi.html`
- `/zashhitnoe-udobrenie-smc-spider-mite-control.html`
