# Changelog

## [0.0.9](https://github.com/achingachris/shadcn-bootstrap/compare/v0.0.8...v0.0.9) (2026-12-25)


### Features

* **blocks:** Angular versions of the nav, footer and auth blocks ([#102](https://github.com/achingachris/shadcn-bootstrap/issues/102)) ([2c0f378](https://github.com/achingachris/shadcn-bootstrap/commit/2c0f3780b5740ee18ebcfa32c13551117fa4bc47))
* **blocks:** install the chart galleries as chart blocks ([#97](https://github.com/achingachris/shadcn-bootstrap/issues/97)) ([a8e6eab](https://github.com/achingachris/shadcn-bootstrap/commit/a8e6eab3869d9b37fa584d57d7c67bf52110517d)), closes [#48](https://github.com/achingachris/shadcn-bootstrap/issues/48)
* **blocks:** Vue and Angular versions of every block ([#106](https://github.com/achingachris/shadcn-bootstrap/issues/106)) ([ca59439](https://github.com/achingachris/shadcn-bootstrap/commit/ca59439f4fc618e057efee2e5a34351393969c99)), closes [#44](https://github.com/achingachris/shadcn-bootstrap/issues/44) [#45](https://github.com/achingachris/shadcn-bootstrap/issues/45)
* **blocks:** Vue versions of the nav, footer and auth blocks ([#99](https://github.com/achingachris/shadcn-bootstrap/issues/99)) ([9d26573](https://github.com/achingachris/shadcn-bootstrap/commit/9d2657341a2b1147fa9377c7570ecc691970d8f7))
* **input-group:** place addons by align and add InputGroupButton, Text, Input and Textarea ([#98](https://github.com/achingachris/shadcn-bootstrap/issues/98)) ([c5d7dc3](https://github.com/achingachris/shadcn-bootstrap/commit/c5d7dc37974aa379829f37788691e166acfd74af))
* support Bootstrap 5.3 (CSS, components and init --bootstrap 5) ([#107](https://github.com/achingachris/shadcn-bootstrap/issues/107)) ([b2fd713](https://github.com/achingachris/shadcn-bootstrap/commit/b2fd7137f24c6d6d5618f2d3398b868dd2535c47))
* **vue:** accept components in as, add a SelectValue slot, and move helpers out of index.ts ([#101](https://github.com/achingachris/shadcn-bootstrap/issues/101)) ([98d2ae4](https://github.com/achingachris/shadcn-bootstrap/commit/98d2ae479ca83ed364f5c306baccefea5ded86da))


### Bug Fixes

* **angular:** make composite hosts block-level and derive Select's label from signals ([#95](https://github.com/achingachris/shadcn-bootstrap/issues/95)) ([3b110fc](https://github.com/achingachris/shadcn-bootstrap/commit/3b110fcebc2a3375f040a0690763e96d60b4b562))
* **button-group:** join text segments and inputs in vertical groups, and fix the example ([#93](https://github.com/achingachris/shadcn-bootstrap/issues/93)) ([4003421](https://github.com/achingachris/shadcn-bootstrap/commit/4003421af86d44046c805769519684966869c9b4)), closes [#25](https://github.com/achingachris/shadcn-bootstrap/issues/25)
* **cli:** stop recording a block as installed once another block takes all its files ([#103](https://github.com/achingachris/shadcn-bootstrap/issues/103)) ([620ad18](https://github.com/achingachris/shadcn-bootstrap/commit/620ad18661832cea7fcec9c38211a7194cf5eaa3))
* **css:** drop !important from input and button groups, and document Bootstrap's unlayered rules ([#100](https://github.com/achingachris/shadcn-bootstrap/issues/100)) ([a75c5f0](https://github.com/achingachris/shadcn-bootstrap/commit/a75c5f0e923ac1d012137fe6af353933cb3e185b))
* **css:** name every token shadcn-bootstrap adds --sb-*, and fix unused tokens ([#94](https://github.com/achingachris/shadcn-bootstrap/issues/94)) ([5b7cff4](https://github.com/achingachris/shadcn-bootstrap/commit/5b7cff4c648a7535a2ba60ecd4e100af50f9556f)), closes [#24](https://github.com/achingachris/shadcn-bootstrap/issues/24)
* **css:** set Bootstrap's tokens instead of restating properties ([#96](https://github.com/achingachris/shadcn-bootstrap/issues/96)) ([8133fcb](https://github.com/achingachris/shadcn-bootstrap/commit/8133fcbdec6d7f14b38e8f80e32a6407c815f54f))
* **date-picker:** sync picked dates with Angular forms and React's placeholder state ([#91](https://github.com/achingachris/shadcn-bootstrap/issues/91)) ([26894c8](https://github.com/achingachris/shadcn-bootstrap/commit/26894c8ee84f4c77208662feb3e922ba51106f55)), closes [#21](https://github.com/achingachris/shadcn-bootstrap/issues/21)
* **registry:** accessibility fixes for hover card, avatar, item and spinner ([#108](https://github.com/achingachris/shadcn-bootstrap/issues/108)) ([1c4cb1c](https://github.com/achingachris/shadcn-bootstrap/commit/1c4cb1c034352e2cd6cd9af75d8980d0cd5db269))
* **registry:** fix what real React, Next.js, Vue and Angular apps turned up in the JS-driven components ([#92](https://github.com/achingachris/shadcn-bootstrap/issues/92)) ([3d4a371](https://github.com/achingachris/shadcn-bootstrap/commit/3d4a37139ac8127accce4ee05f0ecd16336f9aa5))


### Documentation

* **react:** install blocks in a Vite app ([#104](https://github.com/achingachris/shadcn-bootstrap/issues/104)) ([5332900](https://github.com/achingachris/shadcn-bootstrap/commit/53329001b3593e4dae3dc0053966ab9713809386))


### Miscellaneous Chores

* merge dev into main for 0.0.9 ([5b69c5f](https://github.com/achingachris/shadcn-bootstrap/commit/5b69c5f95b2d3a9c33b2b8d97ac55fada261f6ed))
* prepare release 0.0.9 ([#116](https://github.com/achingachris/shadcn-bootstrap/issues/116)) ([3e4187a](https://github.com/achingachris/shadcn-bootstrap/commit/3e4187a8f26403c91e57444b1e310b8d4e28f604))
* **release:** merge main back into dev after 0.0.8 and drop release-as ([#105](https://github.com/achingachris/shadcn-bootstrap/issues/105)) ([6452629](https://github.com/achingachris/shadcn-bootstrap/commit/6452629ba4cbf76ef5717bab87ba27d4094bbb81))

## [0.0.8](https://github.com/achingachris/shadcn-bootstrap/compare/v0.0.7...v0.0.8) (2026-12-20)


### Features

* **cli:** add the init, add, diff and list commands ([#87](https://github.com/achingachris/shadcn-bootstrap/issues/87)) ([de43930](https://github.com/achingachris/shadcn-bootstrap/commit/de43930801099cc4fb41c246ff7d8738e36783d0))


### Bug Fixes

* **registry:** pin each published HTML page to its package version ([27f6a21](https://github.com/achingachris/shadcn-bootstrap/commit/27f6a21c0005f97b344b44de70851fda00510bc4))


### Documentation

* say the HTML pages are in the package since 0.0.7 ([7cc1e49](https://github.com/achingachris/shadcn-bootstrap/commit/7cc1e49171c4e808a0199632377188bb0e41adf7))


### Miscellaneous Chores

* **docs:** move the docs deployment to Cloudflare Pages ([#85](https://github.com/achingachris/shadcn-bootstrap/issues/85)) ([41b9751](https://github.com/achingachris/shadcn-bootstrap/commit/41b975113b23e60cd38bdb757aa5e874e2c4c47e))
* merge dev into main for 0.0.8 ([#88](https://github.com/achingachris/shadcn-bootstrap/issues/88)) ([11226c7](https://github.com/achingachris/shadcn-bootstrap/commit/11226c762f07beb2035b3b2647700f25f6234662))
* merge main back into dev after the 0.0.6 release ([#79](https://github.com/achingachris/shadcn-bootstrap/issues/79)) ([af20846](https://github.com/achingachris/shadcn-bootstrap/commit/af2084620d220a9a914bfb7663b574d58bc398ef))
* merge main back into dev after the 0.0.7 release ([0b5691c](https://github.com/achingachris/shadcn-bootstrap/commit/0b5691c213b81daae1a4c69a95baa84a04c4363b))
* merge main back into dev after the 0.0.7 release ([e3d9b14](https://github.com/achingachris/shadcn-bootstrap/commit/e3d9b14421cc504ab5e6d20ab1e6db8c41657f5e))
* **release:** remove release-as now that 0.0.7 is out ([3838fc4](https://github.com/achingachris/shadcn-bootstrap/commit/3838fc4c3526e6175a88e02dd15f6a7634325f0a))

## [0.0.7](https://github.com/achingachris/shadcn-bootstrap/compare/v0.0.6...v0.0.7) (2026-12-14)


### Features

* **registry:** add a plain HTML page for every block ([#81](https://github.com/achingachris/shadcn-bootstrap/issues/81)) ([73e559d](https://github.com/achingachris/shadcn-bootstrap/commit/73e559d54518dfacb31f9af444cf4ec8d7f83971))


### Miscellaneous Chores

* add @vercel/speed-insights package and integrate into documentation layout ([8a53398](https://github.com/achingachris/shadcn-bootstrap/commit/8a53398616fb6ff59b6a77a338d91d8cf1ca69a1))

## [0.0.6](https://github.com/achingachris/shadcn-bootstrap/compare/v0.1.0...v0.0.6) (2026-12-09)


### Miscellaneous Chores

* merge dev into main for 0.0.6 ([4154678](https://github.com/achingachris/shadcn-bootstrap/commit/4154678fa5677442e82235fb79d8ce16cc3d20dd))
* **release:** force 0.0.6 with release-as in the config ([#76](https://github.com/achingachris/shadcn-bootstrap/issues/76)) ([133c283](https://github.com/achingachris/shadcn-bootstrap/commit/133c283d60458347545255bcd7398a785ed7919c))

## [0.1.0](https://github.com/achingachris/shadcn-bootstrap/compare/v0.0.5...v0.1.0) (2026-12-09)


### Features

* **registry:** add UI blocks, Image component, and docs sidebar ([#71](https://github.com/achingachris/shadcn-bootstrap/issues/71)) ([b0c346e](https://github.com/achingachris/shadcn-bootstrap/commit/b0c346e318702ec2eafbfcf2be7bc022aac38f18))


### Documentation

* cover Bootstrap 6's customize and color utility pages ([#72](https://github.com/achingachris/shadcn-bootstrap/issues/72)) ([ac3f0d4](https://github.com/achingachris/shadcn-bootstrap/commit/ac3f0d435f8df63a10efab034155a9f8e90c23e9))


### Miscellaneous Chores

* merge dev into main for 0.0.6 ([c86e256](https://github.com/achingachris/shadcn-bootstrap/commit/c86e25691d0a45712a759366773f6d25e645d712))
* merge main back into dev after the 0.0.5 release ([b0a9d56](https://github.com/achingachris/shadcn-bootstrap/commit/b0a9d560fa4a08c46a774e5794504811e5f6b325))
* merge main back into dev after the 0.0.5 release ([4369152](https://github.com/achingachris/shadcn-bootstrap/commit/4369152ba5f3972c049916580c4f30388ea49c6e))
* prepare release 0.0.6 ([#73](https://github.com/achingachris/shadcn-bootstrap/issues/73)) ([5388168](https://github.com/achingachris/shadcn-bootstrap/commit/538816871d87f94b7b137192973f5116d0cc8add))

## [0.0.5](https://github.com/achingachris/shadcn-bootstrap/compare/v0.0.41...v0.0.5) (2026-12-09)


### ⚠ BREAKING CHANGES

* cover Bootstrap 6's sections, components and layout ([#52](https://github.com/achingachris/shadcn-bootstrap/issues/52))
* **css:** draw all shadcn chart types in CSS with docs galleries ([#43](https://github.com/achingachris/shadcn-bootstrap/issues/43))
* **css:** add font tokens and custom colors for the theme generator ([#42](https://github.com/achingachris/shadcn-bootstrap/issues/42))

### Features

* cover Bootstrap 6's sections, components and layout ([#52](https://github.com/achingachris/shadcn-bootstrap/issues/52)) ([a529c47](https://github.com/achingachris/shadcn-bootstrap/commit/a529c478158ade23bec8178d8ef73c2a7c0199f1))
* **css:** add font tokens and custom colors for the theme generator ([#42](https://github.com/achingachris/shadcn-bootstrap/issues/42)) ([c7c8b2d](https://github.com/achingachris/shadcn-bootstrap/commit/c7c8b2dfeacb5c6d979a56e8fa546dea316621e3))
* **css:** draw all shadcn chart types in CSS with docs galleries ([#43](https://github.com/achingachris/shadcn-bootstrap/issues/43)) ([81f3d92](https://github.com/achingachris/shadcn-bootstrap/commit/81f3d92bae58cbede0078222a5a87232523dd1d9))
* **registry:** add blocks for React and Next.js ([#49](https://github.com/achingachris/shadcn-bootstrap/issues/49)) ([9e31c28](https://github.com/achingachris/shadcn-bootstrap/commit/9e31c28852d2fc4b49cceb7fab62fbd4ee3d39d1))


### Bug Fixes

* **css:** keep shadow-xs on pressed outline toggle; add :not([class]) to prose blockquote ([#39](https://github.com/achingachris/shadcn-bootstrap/issues/39)) ([9507f7e](https://github.com/achingachris/shadcn-bootstrap/commit/9507f7e2206f291d1ea9497cd7cdc8ce53ec38f1)), closes [#31](https://github.com/achingachris/shadcn-bootstrap/issues/31)
* **registry:** keep the Select and Combobox placeholder in plain HTML ([#55](https://github.com/achingachris/shadcn-bootstrap/issues/55)) ([5058acc](https://github.com/achingachris/shadcn-bootstrap/commit/5058acc4556d2d326e0a9c69d96647028e9796f7))
* **registry:** keep toasts visible around modals and fix scrollspy, strength and radius edge cases ([#58](https://github.com/achingachris/shadcn-bootstrap/issues/58)) ([e7aaa26](https://github.com/achingachris/shadcn-bootstrap/commit/e7aaa26652d10e09bdbb2ea520964d46503e0954))
* resolve review findings across docs, registry and skills ([#59](https://github.com/achingachris/shadcn-bootstrap/issues/59)) ([038391f](https://github.com/achingachris/shadcn-bootstrap/commit/038391f8b96b0f79e1e372b3a8f7fe43eae2ef1a))


### Documentation

* add the new logo, favicons and Open Graph image ([#41](https://github.com/achingachris/shadcn-bootstrap/issues/41)) ([83c9dfe](https://github.com/achingachris/shadcn-bootstrap/commit/83c9dfef386ec67e2eb3eae06c9d1aca54d86837))
* align docs, skills and AGENTS.md with the current catalog and code ([#57](https://github.com/achingachris/shadcn-bootstrap/issues/57)) ([a1fcad2](https://github.com/achingachris/shadcn-bootstrap/commit/a1fcad2a811b92944161c27f8c7206f7e49c1b4f))
* drop the community port notice from the README and AGENTS.md ([#56](https://github.com/achingachris/shadcn-bootstrap/issues/56)) ([4f53004](https://github.com/achingachris/shadcn-bootstrap/commit/4f530043d72848d8843cc344d9a5401df133a9df))
* list components without tier grouping ([#53](https://github.com/achingachris/shadcn-bootstrap/issues/53)) ([dffaae6](https://github.com/achingachris/shadcn-bootstrap/commit/dffaae645a1cb6c684cf40153e54ac4f3edaeaf2))


### Miscellaneous Chores

* merge dev into main for 0.0.5 ([f8efc22](https://github.com/achingachris/shadcn-bootstrap/commit/f8efc2200c62a023c7dc6b188c44e6fb9ceda890))
* merge main back into dev after the 0.0.41 release ([#54](https://github.com/achingachris/shadcn-bootstrap/issues/54)) ([543afdd](https://github.com/achingachris/shadcn-bootstrap/commit/543afddd70334a082c90289bcd3354bf6f807a9b))
* prepare release 0.0.5 ([#60](https://github.com/achingachris/shadcn-bootstrap/issues/60)) ([b75f887](https://github.com/achingachris/shadcn-bootstrap/commit/b75f887317e4307445106fdab1e33d563150c96b))

## [0.0.41](https://github.com/achingachris/shadcn-bootstrap/compare/v0.0.4...v0.0.41) (2026-12-07)


### Documentation

* add a shadcn/ui migration guide, three agent skills and a page per skill ([#37](https://github.com/achingachris/shadcn-bootstrap/issues/37)) ([0907ed0](https://github.com/achingachris/shadcn-bootstrap/commit/0907ed03a45a0672bee58af4f0653ce93cee968d))
* describe 0.0.4 as shipping all 66 components ([02001f0](https://github.com/achingachris/shadcn-bootstrap/commit/02001f028c3dd6d8c9fec2f91eec633250707351))
* describe 0.0.4 as shipping all 66 components ([460fdc8](https://github.com/achingachris/shadcn-bootstrap/commit/460fdc8a7827ffed041d6414138daaae315a74c5))


### Miscellaneous Chores

* release 0.0.41 (merge dev into main) ([a7ac182](https://github.com/achingachris/shadcn-bootstrap/commit/a7ac1829169c69a15110479087efe635fa12e4e7))

## [0.0.4](https://github.com/achingachris/shadcn-bootstrap/compare/v0.0.3...v0.0.4) (2026-12-05)


### ⚠ BREAKING CHANGES

* **registry:** the peer dependency is now bootstrap ^6.0.0-alpha.2 and the browser floor is Chrome and Edge 138, Firefox 147 and Safari 26. Upgrade Bootstrap from 6.0.0-alpha.1 before updating.

### Features

* **docs:** add AI prompt tab and copy/open-in-AI page actions ([3c9426c](https://github.com/achingachris/shadcn-bootstrap/commit/3c9426cd011166fc6dfa6d78017555fd3a6eddab))
* **registry:** build all 66 components on Bootstrap 6.0.0-alpha.2 ([#33](https://github.com/achingachris/shadcn-bootstrap/issues/33)) ([bf1c03c](https://github.com/achingachris/shadcn-bootstrap/commit/bf1c03cbe381634571581a56f0c676da20da715c))


### Miscellaneous Chores

* **registry:** ship the built components in 0.0.4 ([1de82e1](https://github.com/achingachris/shadcn-bootstrap/commit/1de82e1d75a612c80b269228bb802c2d53d6d9c9))

## [0.0.3](https://github.com/achingachris/shadcn-bootstrap/compare/v0.0.2...v0.0.3) (2026-11-22)


### Bug Fixes

* **package:** point homepage at the docs' new domain ([#16](https://github.com/achingachris/shadcn-bootstrap/issues/16)) ([0113fae](https://github.com/achingachris/shadcn-bootstrap/commit/0113fae4efd93ea06a178acad034db87bb84eae7))

## [0.0.2](https://github.com/achingachris/shadcn-bootstrap/compare/v0.0.1...v0.0.2) (2026-11-22)


### Bug Fixes

* **package:** link the docs site and issue tracker on npm ([#12](https://github.com/achingachris/shadcn-bootstrap/issues/12)) ([8e2798c](https://github.com/achingachris/shadcn-bootstrap/commit/8e2798c7a1fa139b0c2837d8c822c542e5e58c78))
