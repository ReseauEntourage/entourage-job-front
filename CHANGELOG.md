# Changelog

## [2.34.0](https://github.com/ReseauEntourage/entourage-job-front/compare/v2.33.0...v2.34.0) (2026-12-18)


### Features

* **referents:** show a line never saved as "Non renseignée" ([771bb45](https://github.com/ReseauEntourage/entourage-job-front/commit/771bb4584d97442c0415c1285b04068070908ae1))

## [2.33.0](https://github.com/ReseauEntourage/entourage-job-front/compare/v2.32.0...v2.33.0) (2026-12-17)


### Features

* **backoffice:** manage zone referents from the admin back office ([c1f1ff5](https://github.com/ReseauEntourage/entourage-job-front/commit/c1f1ff52a00fd645014c982732b7016b29542f17))


### Bug Fixes

* **backoffice:** address the review of the zone referents page ([baa43b9](https://github.com/ReseauEntourage/entourage-job-front/commit/baa43b9163fbfbbb440c8dc29a8b0ef61d486f60))
* **select-async:** tolerate a missing state in noOptionsMessage ([ee67396](https://github.com/ReseauEntourage/entourage-job-front/commit/ee67396d8c4772ced418433e3c57a224da2bd926))
* **zone-referents:** map a refused save on the back error code ([fba2566](https://github.com/ReseauEntourage/entourage-job-front/commit/fba2566e587b4294c562a8fc06491a4507b1b1e1))

## [2.32.0](https://github.com/ReseauEntourage/entourage-job-front/compare/v2.31.0...v2.32.0) (2026-12-09)


### Features

* **password:** drop the example refusal sentence from the tips ([129606f](https://github.com/ReseauEntourage/entourage-job-front/commit/129606fda949ee0014e7ae7afb4f90b195257e29))
* **password:** drop the optional types from the empty field guide ([7e88f7d](https://github.com/ReseauEntourage/entourage-job-front/commit/7e88f7d55d48ea64a4ad3b5ee2ee53fb14736ba5))
* **password:** follow the password policy served by the API ([5c99163](https://github.com/ReseauEntourage/entourage-job-front/commit/5c9916310d5b024354ba37cb9d3fc416e9d5b212))
* **password:** reword the example passphrase tip ([5c0d0a6](https://github.com/ReseauEntourage/entourage-job-front/commit/5c0d0a6c72389818fdb4d29d05649835656b7905))
* **password:** show an alert icon before the password rule errors ([2cba362](https://github.com/ReseauEntourage/entourage-job-front/commit/2cba362da098d4e38f9d01ba33866407abcb51b0))
* **password:** show the API password refusals under the field ([52f8a13](https://github.com/ReseauEntourage/entourage-job-front/commit/52f8a13973bc112f9e86a251a75b35f3fe62cf27))
* **password:** simplify the guide sentences ([03be513](https://github.com/ReseauEntourage/entourage-job-front/commit/03be513a8213eb89c657467080dd129a7c1a67c9))


### Bug Fixes

* **login:** offer the reset hint only for a blocked account ([deea3a0](https://github.com/ReseauEntourage/entourage-job-front/commit/deea3a0dd1a0405fd3c3339ac5cf984f3d6e795b))
* **login:** show the real delay of a blocked login ([2fdca5b](https://github.com/ReseauEntourage/entourage-job-front/commit/2fdca5bad1ac341aa3adae9aef2e425637e06a4f))
* **password:** announce only the changes of state of the guide ([82f2f2e](https://github.com/ReseauEntourage/entourage-job-front/commit/82f2f2ecdcee0d669532f4c77011ab1803ea241b))
* **registration:** skip the generic toast for a refused password ([b493674](https://github.com/ReseauEntourage/entourage-job-front/commit/b49367405acf12c8ca6f97f74fe11eb0aec67e6d))

## [2.31.0](https://github.com/ReseauEntourage/entourage-job-front/compare/v2.30.1...v2.31.0) (2026-12-07)


### Features

* **cv:** add Bordeaux to the regions listed when no candidate is found ([#942](https://github.com/ReseauEntourage/entourage-job-front/issues/942)) ([0616e9b](https://github.com/ReseauEntourage/entourage-job-front/commit/0616e9bfd12a5edfcb591154612441e7d4cbd9d0))


### Bug Fixes

* **deps:** override minimatch and glob to patched versions ([#945](https://github.com/ReseauEntourage/entourage-job-front/issues/945)) ([8fd2782](https://github.com/ReseauEntourage/entourage-job-front/commit/8fd2782cd8b1894a306b0d84facc95ceaf329753))

## [2.30.1](https://github.com/ReseauEntourage/entourage-job-front/compare/v2.30.0...v2.30.1) (2026-12-03)


### Bug Fixes

* **deps:** update dependency @datadog/browser-rum to v7 ([cccf45d](https://github.com/ReseauEntourage/entourage-job-front/commit/cccf45d1979d344f42b5b8ad055b624b45371801))
* **deps:** update dependency @n8tb1t/use-scroll-position to v4 ([cccf45d](https://github.com/ReseauEntourage/entourage-job-front/commit/cccf45d1979d344f42b5b8ad055b624b45371801))
* **deps:** update dependency expect to v30 ([cccf45d](https://github.com/ReseauEntourage/entourage-job-front/commit/cccf45d1979d344f42b5b8ad055b624b45371801))
* **hooks:** derive useIsAtBottom state from scroll position only ([cccf45d](https://github.com/ReseauEntourage/entourage-job-front/commit/cccf45d1979d344f42b5b8ad055b624b45371801))
* **rgpd:** do not collect Datadog RUM data until consent is granted ([cccf45d](https://github.com/ReseauEntourage/entourage-job-front/commit/cccf45d1979d344f42b5b8ad055b624b45371801))

## [2.30.0](https://github.com/ReseauEntourage/entourage-job-front/compare/v2.29.5...v2.30.0) (2026-11-27)


### Features

* **dashboard:** add the donation block ([a41b6d2](https://github.com/ReseauEntourage/entourage-job-front/commit/a41b6d290d59d2653a9245a748300bc33185701f))
* **dashboard:** bloc de don du tableau de bord (EN-9865) ([247be48](https://github.com/ReseauEntourage/entourage-job-front/commit/247be480bab1d2248244a644cbe1e37fa5362f64))
* **events:** add dedicated image for the awareness workshop event type ([df8369f](https://github.com/ReseauEntourage/entourage-job-front/commit/df8369f548ce591af94817a079ada16a73ccbf65))
* **messaging:** hide AI assistant banner for the session on open ([161d02f](https://github.com/ReseauEntourage/entourage-job-front/commit/161d02f38e4bf2a452671286b7b79b5563fe988d))


### Bug Fixes

* **button:** open external links in a new tab and announce it ([f6ed3f8](https://github.com/ReseauEntourage/entourage-job-front/commit/f6ed3f897cc34d2836955b5829fe9a8d7af9d146))
* **deps:** adapt code to react-hook-form 7.92.0 ([0d21b0a](https://github.com/ReseauEntourage/entourage-job-front/commit/0d21b0a61262530edf0f9b14c7a214e790850407))
* **deps:** adapt CV share buttons to react-share 6 ([e40e768](https://github.com/ReseauEntourage/entourage-job-front/commit/e40e76897589c39dd7cf0cea78766af907bab554))
* **deps:** adapt eslint config to eslint 10 ([116b8f6](https://github.com/ReseauEntourage/entourage-job-front/commit/116b8f6bab2e0cae96d8a5b9924935f581acf6c5))
* **deps:** adapt icon names to lucide-react v1 ([149244b](https://github.com/ReseauEntourage/entourage-job-front/commit/149244b248f5dfd185edc7e8039c5edfe7cd414d))
* **deps:** adapt jest config to ESM-only marked 18 ([2252d1e](https://github.com/ReseauEntourage/entourage-job-front/commit/2252d1ed4d9dd29fd00804443b7d15db18260764))
* **deps:** transform ESM-only uuid in jest ([fb206b0](https://github.com/ReseauEntourage/entourage-job-front/commit/fb206b04c33b30db2318e9e0eaf227b96a5606b3))
* **deps:** update dependency check-password-strength to v3 ([7e576f0](https://github.com/ReseauEntourage/entourage-job-front/commit/7e576f05b45a74e903ad2afca0b58b7a3bee6309))
* **deps:** update dependency check-password-strength to v3 ([b392afe](https://github.com/ReseauEntourage/entourage-job-front/commit/b392afe3e74460d07b1770e94b8272a8565db636))
* **deps:** update dependency dotenv to v18 ([5db1e8f](https://github.com/ReseauEntourage/entourage-job-front/commit/5db1e8fd6ef8440ea3dcf046b52e5b4e16c76191))
* **deps:** update dependency dotenv to v18 ([123ab5c](https://github.com/ReseauEntourage/entourage-job-front/commit/123ab5c556f62552aeab13f377791570ea2c3564))
* **deps:** update dependency lucide-react to v1 ([ff2ad5f](https://github.com/ReseauEntourage/entourage-job-front/commit/ff2ad5fdefec0085013a75898956697a78e4f22c))
* **deps:** update dependency lucide-react to v1 ([a31bd7e](https://github.com/ReseauEntourage/entourage-job-front/commit/a31bd7e4df175726bb9ee6d53c8c55c843a25e4d))
* **deps:** update dependency marked to v18 ([2b25240](https://github.com/ReseauEntourage/entourage-job-front/commit/2b252408bd884404c371ba0a4d94301693a36e5a))
* **deps:** update dependency marked to v18 ([223a28b](https://github.com/ReseauEntourage/entourage-job-front/commit/223a28bb59af9e2e0fe1f64bf209b6772ae0e5d3))
* **deps:** update dependency next to v16.4.6 ([d43d06f](https://github.com/ReseauEntourage/entourage-job-front/commit/d43d06f82aeaf5e29fd92ecf0a4a6672105223c5))
* **deps:** update dependency next to v16.4.6 ([2717fe3](https://github.com/ReseauEntourage/entourage-job-front/commit/2717fe3050d106183059deb5c47932fb537a270f))
* **deps:** update dependency pusher-js to v8 ([816fb96](https://github.com/ReseauEntourage/entourage-job-front/commit/816fb9688362fac395e634c4d7be9fa750b0f885))
* **deps:** update dependency pusher-js to v8 ([5d19a85](https://github.com/ReseauEntourage/entourage-job-front/commit/5d19a853bc86a5b42c5d6626d7c484fc35f6bb3a))
* **deps:** update dependency react-share to v6 ([bef54d0](https://github.com/ReseauEntourage/entourage-job-front/commit/bef54d00f42d0c415f9eefb57e03943d9f7221c4))
* **deps:** update dependency react-share to v6 ([abd5b6b](https://github.com/ReseauEntourage/entourage-job-front/commit/abd5b6b786f2e4b0e31374740ba7234dacb8c626))
* **deps:** update dependency react-spinners to ^0.17.0 ([d453e53](https://github.com/ReseauEntourage/entourage-job-front/commit/d453e537c5421931dcd1fbcecc936fc103ceedf2))
* **deps:** update dependency react-spinners to ^0.17.0 ([07c5fa9](https://github.com/ReseauEntourage/entourage-job-front/commit/07c5fa9da6848decb26da9d12a8c1c6982552217))
* **deps:** update dependency react-tooltip to v6 ([cb89071](https://github.com/ReseauEntourage/entourage-job-front/commit/cb89071493f4dd1372b9aceba8f001692f29b999))
* **deps:** update dependency react-tooltip to v6 ([aeb619e](https://github.com/ReseauEntourage/entourage-job-front/commit/aeb619e7eac4c784cc4c4906f46f8c9ed1b08398))
* **deps:** update dependency swiper to v14 ([d5691e1](https://github.com/ReseauEntourage/entourage-job-front/commit/d5691e13306b95f31112f489c67dfe68e0e6dab2))
* **deps:** update dependency swiper to v14 ([14166da](https://github.com/ReseauEntourage/entourage-job-front/commit/14166da2ecb94308c0846f096ac07010600e5306))
* **deps:** update dependency uuid to v14 ([cc99146](https://github.com/ReseauEntourage/entourage-job-front/commit/cc99146359632573c27bf4f38e37a617f5833244))
* **deps:** update dependency uuid to v14 ([8917a79](https://github.com/ReseauEntourage/entourage-job-front/commit/8917a797210a575626e1e93580b9d99e35950127))
* **deps:** update react ([b5c9ce5](https://github.com/ReseauEntourage/entourage-job-front/commit/b5c9ce56266141455cda7f7a55925f079903533f))
* **deps:** update react ([9914f30](https://github.com/ReseauEntourage/entourage-job-front/commit/9914f30fad77b6aaa36b9cb1e36e04b8d651e8b5))
* **messaging:** guard the nullable conversation id before includes ([ef1c695](https://github.com/ReseauEntourage/entourage-job-front/commit/ef1c695cce517fbd04d200d738665ab5671ff32e))
* **messaging:** match the mobile compact banner's "Ouvrir" button ([f800310](https://github.com/ReseauEntourage/entourage-job-front/commit/f800310a2d7c01934fa86740d93f06e7b6ea3909))
* **release:** add issues permission, gate deploy on CI success ([705c45f](https://github.com/ReseauEntourage/entourage-job-front/commit/705c45f256063200310058a4f2f71b781359cba0))
* **release:** scope permissions, fix tag naming, reconcile stale tag ([1ab3db3](https://github.com/ReseauEntourage/entourage-job-front/commit/1ab3db36368752b32ad455c4eaa18d8dc59e76fc))
