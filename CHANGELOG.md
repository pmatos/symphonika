# Changelog

## [0.12.1](https://github.com/pmatos/symphonika/compare/v0.12.0...v0.12.1) (2026-12-13)


### Bug Fixes

* stop killing codex after a completed turn ([#952](https://github.com/pmatos/symphonika/issues/952)) ([3ce5494](https://github.com/pmatos/symphonika/commit/3ce54945a04880d2a655498b14b6b00f4c6d0a81))

# [0.12.0](https://github.com/pmatos/symphonika/compare/v0.11.0...v0.12.0) (2026-10-25)


### Bug Fixes

* record claim-verified cross-branch routine prs ([#911](https://github.com/pmatos/symphonika/issues/911)) ([7a444da](https://github.com/pmatos/symphonika/commit/7a444da34107dca2552e195c424773076e1abb57))


### Features

* add an evidence-linked work briefing ([#917](https://github.com/pmatos/symphonika/issues/917)) ([5ff4149](https://github.com/pmatos/symphonika/commit/5ff4149bf9fe9dfca17138c94509898e33f0c196))
* focus maestro conversations on a project ([#914](https://github.com/pmatos/symphonika/issues/914)) ([b5f7078](https://github.com/pmatos/symphonika/commit/b5f70780fcf3470048d3669e1ed6c189a1310e25))
* group native sub-issues under their epic ([#918](https://github.com/pmatos/symphonika/issues/918)) ([2b2b987](https://github.com/pmatos/symphonika/commit/2b2b9874ba24a82c134aaf6870a3d986b8c43331))
* native github parent supersedes the parent heading ([#921](https://github.com/pmatos/symphonika/issues/921)) ([b5dc77e](https://github.com/pmatos/symphonika/commit/b5dc77edc216ce9dd7a64ddb8af1d99e2dbb8836))
* park a state override when its definition changed ([#920](https://github.com/pmatos/symphonika/issues/920)) ([b4dc599](https://github.com/pmatos/symphonika/commit/b4dc59995180ff3849262c053392f10dd55b5e3b))
* preview and confirm recovery of a stopped fsm state ([#919](https://github.com/pmatos/symphonika/issues/919)) ([f86c732](https://github.com/pmatos/symphonika/commit/f86c732c7b7f9a188fd662675095437db9f03dcc))
* record native github parent evidence on issue snapshots ([#916](https://github.com/pmatos/symphonika/issues/916)) ([cfcac75](https://github.com/pmatos/symphonika/commit/cfcac75367e703faa0c4c20ceab38a19010f8f32))
* recover a stopped fsm state with a different provider (backend) ([#915](https://github.com/pmatos/symphonika/issues/915)) ([9b0e284](https://github.com/pmatos/symphonika/commit/9b0e284012ddf7d47f3e15263d0cc16429ea66c5))
* report work history over rolling and custom date ranges ([#922](https://github.com/pmatos/symphonika/issues/922)) ([b5e21bb](https://github.com/pmatos/symphonika/commit/b5e21bb889a1d8a4bb4be7219874155cb2b055c4))
* review and rebind a parked state provider override ([#923](https://github.com/pmatos/symphonika/issues/923)) ([ca6afa5](https://github.com/pmatos/symphonika/commit/ca6afa591ff7bff25db49b45e82c7de6a49801e2))

# [0.11.0](https://github.com/pmatos/symphonika/compare/v0.10.0...v0.11.0) (2026-10-18)


### Bug Fixes

* drop the legacy [ptt] tag from routine fan-out email subjects ([#897](https://github.com/pmatos/symphonika/issues/897)) ([fdbf1be](https://github.com/pmatos/symphonika/commit/fdbf1bed2ae972d9f9bf761539c4f078a49c0a2d))
* render cross-branch routine prs uniformly in fan-out summaries ([#898](https://github.com/pmatos/symphonika/issues/898)) ([c60cf66](https://github.com/pmatos/symphonika/commit/c60cf664d25ac1a45521da5cc8743507f2491a20))


### Features

* route each fsm agent state by its chosen provider ([#899](https://github.com/pmatos/symphonika/issues/899)) ([be1e4e7](https://github.com/pmatos/symphonika/commit/be1e4e784f345cb3ea18c4dfb8ef6a258cb1ba00))

# [0.10.0](https://github.com/pmatos/symphonika/compare/v0.9.2...v0.10.0) (2026-10-11)


### Bug Fixes

* fail the run when the issue branch never reached origin ([#879](https://github.com/pmatos/symphonika/issues/879)) ([e5438d9](https://github.com/pmatos/symphonika/commit/e5438d9ffc54c6828ce32c6df4a798884bacfb91))
* ignore subagent thread events in the codex reducer ([#840](https://github.com/pmatos/symphonika/issues/840)) ([1170fa9](https://github.com/pmatos/symphonika/commit/1170fa998498f1c39e5f0c96edea262821bdb1c2))
* park for a human when checks never started instead of routing to autofix ([#877](https://github.com/pmatos/symphonika/issues/877)) ([042823a](https://github.com/pmatos/symphonika/commit/042823ab85bbae8f68b9af519ae99939034dace7))


### Features

* add a pm-plan planning stage ahead of implementation ([#880](https://github.com/pmatos/symphonika/issues/880)) ([0ec08c8](https://github.com/pmatos/symphonika/commit/0ec08c876ea10e46ddc63a0f05294b650eb063f3))
* add graph drill-down to the issue run chain ([#887](https://github.com/pmatos/symphonika/issues/887)) ([afdb350](https://github.com/pmatos/symphonika/commit/afdb35057671e26898f34aa507218bc0cb282bdf))
* chat with read-only maestro across projects ([#874](https://github.com/pmatos/symphonika/issues/874)) ([e65dbb7](https://github.com/pmatos/symphonika/commit/e65dbb72cb315090f965fd637fcbaef92b989dd6))
* edit project ready label, priority, and epic vocabulary ([#888](https://github.com/pmatos/symphonika/issues/888)) ([c1c2f78](https://github.com/pmatos/symphonika/commit/c1c2f78e4955f1d04db228986bf9c26b9accbdb0))
* ground maestro in a read-only maestro workspace ([#886](https://github.com/pmatos/symphonika/issues/886)) ([0ebc6c6](https://github.com/pmatos/symphonika/commit/0ebc6c6f192fcb1eb0c3cc2060c1c5639b2ec5a2))
* include run id and last agent message in the sym:human-needed comment ([#878](https://github.com/pmatos/symphonika/issues/878)) ([a6fc820](https://github.com/pmatos/symphonika/commit/a6fc8206aeabee90cf87379f2bb543f5eaead44c))
* migrate to a single configurable ready_label per project ([#881](https://github.com/pmatos/symphonika/issues/881)) ([defa508](https://github.com/pmatos/symphonika/commit/defa5088d9a5c8a6254bc5583aec7c04c411d42b))
* show an actionable daily work overview ([#872](https://github.com/pmatos/symphonika/issues/872)) ([474dc31](https://github.com/pmatos/symphonika/commit/474dc31529a89d9c32a10e88386599b857627fb1))
* show an issue's run chain as a readable fsm timeline ([#873](https://github.com/pmatos/symphonika/issues/873)) ([df05322](https://github.com/pmatos/symphonika/commit/df0532220fe2643a1a34bd357d55549a87e0ca1c))
* start an issue with a chain-wide provider choice ([#889](https://github.com/pmatos/symphonika/issues/889)) ([71b525a](https://github.com/pmatos/symphonika/commit/71b525ac248e242bda85627f60b834a465458ba0))

## [0.9.2](https://github.com/pmatos/symphonika/compare/v0.9.1...v0.9.2) (2026-10-05)


### Bug Fixes

* say whether the branch reached origin when pr discovery gives up ([#831](https://github.com/pmatos/symphonika/issues/831)) ([0437de9](https://github.com/pmatos/symphonika/commit/0437de9ebaf88d61add841a5fe8333b959097393))

## [0.9.1](https://github.com/pmatos/symphonika/compare/v0.9.0...v0.9.1) (2026-10-04)


### Bug Fixes

* flag the issue sym:human-needed when the progress guard parks a run ([#829](https://github.com/pmatos/symphonika/issues/829)) ([6cab8c8](https://github.com/pmatos/symphonika/commit/6cab8c85ae92a8ae82e8a18a569669da77e1e2b8))

# [0.9.0](https://github.com/pmatos/symphonika/compare/v0.8.0...v0.9.0) (2026-10-03)


### Bug Fixes

* update pinned claude-code-action SHA in workflow test ([#823](https://github.com/pmatos/symphonika/issues/823)) ([293f52a](https://github.com/pmatos/symphonika/commit/293f52a02d0edbe9bc6546bcd452bf5bd2b8418e))


### Features

* fall back to gh auth token in doctor when github_token is unset ([#826](https://github.com/pmatos/symphonika/issues/826)) ([65d716d](https://github.com/pmatos/symphonika/commit/65d716d8725dbded2229bd675a29637ad4043dcc))
* gate workflow states on a structured final-message claim instead of BLOCKED.md ([#825](https://github.com/pmatos/symphonika/issues/825)) ([e1b9d1a](https://github.com/pmatos/symphonika/commit/e1b9d1a3833c56b4d6010537bac06816637802f2))

# [0.8.0](https://github.com/pmatos/symphonika/compare/v0.7.0...v0.8.0) (2026-09-27)


### Bug Fixes

* make branch-advancement check survive a mid-attempt rebase ([#807](https://github.com/pmatos/symphonika/issues/807)) ([82c6c28](https://github.com/pmatos/symphonika/commit/82c6c28939034b804910ec3eb3222505838c0431))
* make daemon polling tests deterministic ([#815](https://github.com/pmatos/symphonika/issues/815)) ([8999155](https://github.com/pmatos/symphonika/commit/89991556b7db867faa9825c137de74f8171bcd18))
* update pinned claude-code-action SHA in workflow test ([#808](https://github.com/pmatos/symphonika/issues/808)) ([75966d5](https://github.com/pmatos/symphonika/commit/75966d5af8d9abd53618a6b193219b70222379bd))


### Features

* flag installed unit whose pinned node runtime no longer exists ([#812](https://github.com/pmatos/symphonika/issues/812)) ([88a4564](https://github.com/pmatos/symphonika/commit/88a4564ea96ed0030aad4a804cee9f4db0992c7b))
* **workflow:** add a file-based workflow claim channel via claim_status ([#814](https://github.com/pmatos/symphonika/issues/814)) ([4102975](https://github.com/pmatos/symphonika/commit/4102975987621ab3a8450e8eef66f125f519fd22))

# [0.7.0](https://github.com/pmatos/symphonika/compare/v0.6.1...v0.7.0) (2026-09-18)


### Bug Fixes

* accept OMP prompt responses that omit agentInvoked ([#778](https://github.com/pmatos/symphonika/issues/778)) ([07e7dad](https://github.com/pmatos/symphonika/commit/07e7dad719aa3b91aa318c760a9f6ee89fd0a653))
* defer pr follow-up merge while an fsm run is actively running ([#796](https://github.com/pmatos/symphonika/issues/796)) ([806db6c](https://github.com/pmatos/symphonika/commit/806db6c621c578c038214156fa0eeaa0434e1b47))
* derive resume command executable from the attempt's providerCommand ([#795](https://github.com/pmatos/symphonika/issues/795)) ([41fdaca](https://github.com/pmatos/symphonika/commit/41fdacaf89fb113db1ad48b43fe5c28e9cd8cbea))
* hide projects retired from config in dashboard and status listings ([#787](https://github.com/pmatos/symphonika/issues/787)) ([531c826](https://github.com/pmatos/symphonika/commit/531c826bb0f8d3005a0bae8af540203160ec9bd7))
* keep active projects during a config-parse fallback tick ([#793](https://github.com/pmatos/symphonika/issues/793)) ([33d3970](https://github.com/pmatos/symphonika/commit/33d397042459e826742f2f67ebe413cfa10040f6))
* route onCopied exceptions to the copy fallback ([#792](https://github.com/pmatos/symphonika/issues/792)) ([4977460](https://github.com/pmatos/symphonika/commit/49774600fcd982f7b8fc89adf1f5c014ad8525b7))
* suppress PR discovery for a stage superseded by an active continuation ([#774](https://github.com/pmatos/symphonika/issues/774)) ([d224927](https://github.com/pmatos/symphonika/commit/d224927a66a2bc8c21fae3aa5c808d07de4e4741))
* update pinned claude-code-action SHA in workflow test ([#770](https://github.com/pmatos/symphonika/issues/770)) ([94ab2a8](https://github.com/pmatos/symphonika/commit/94ab2a89f0dd4f2d04d4cf938b772c5282e9524f))
* **workflow:** give the implement stage its own prompts/impl.md ([#768](https://github.com/pmatos/symphonika/issues/768)) ([37a7297](https://github.com/pmatos/symphonika/commit/37a729714762ecf090978d4080c276e077062cb5))


### Features

* add a copy-resume-command button for failed/blocked/stale runs ([#782](https://github.com/pmatos/symphonika/issues/782)) ([b2cb675](https://github.com/pmatos/symphonika/commit/b2cb6756733b347d35991052f27f7f04085e45ca))
* map OMP agent_start to a progress normalized event ([#780](https://github.com/pmatos/symphonika/issues/780)) ([b3b55bb](https://github.com/pmatos/symphonika/commit/b3b55bbf8331048dcfa872fd879786e0aa54be37))
* post a comment when sym:human-needed is added ([#773](https://github.com/pmatos/symphonika/issues/773)) ([1bef8fc](https://github.com/pmatos/symphonika/commit/1bef8fcb0704cc6dc281e79e3f456f5fc6397efa))
* reclaim issue workspace disk space after terminal state ([#794](https://github.com/pmatos/symphonika/issues/794)) ([b9cbd00](https://github.com/pmatos/symphonika/commit/b9cbd0010529deea306c05eacfbef4a0ea5218ff))
* **routines:** add a file-based routine outcome claim channel ([#775](https://github.com/pmatos/symphonika/issues/775)) ([710ec91](https://github.com/pmatos/symphonika/commit/710ec91ccb9a4d7b1a4f1070705d7debeea09e0d))

## [0.6.1](https://github.com/pmatos/symphonika/compare/v0.6.0...v0.6.1) (2026-09-13)


### Bug Fixes

* tell agents this run has no asynchronous wakeup ([#763](https://github.com/pmatos/symphonika/issues/763)) ([a1c64dc](https://github.com/pmatos/symphonika/commit/a1c64dc5df083b6365f95e486dde11616e053446))

# [0.6.0](https://github.com/pmatos/symphonika/compare/v0.5.0...v0.6.0) (2026-09-13)


### Bug Fixes

* add provenance check before deleting the BLOCKED.md sentinel ([#741](https://github.com/pmatos/symphonika/issues/741)) ([7b3865b](https://github.com/pmatos/symphonika/commit/7b3865b3451d63fbcb89bbe1c85413b2186fb6e6))
* bound routine claim-url verification's github read to a non-fatal timeout ([#756](https://github.com/pmatos/symphonika/issues/756)) ([cbdcd5f](https://github.com/pmatos/symphonika/commit/cbdcd5f54571dd300bd0a7cd7938539cd9000092))
* give raw-fsm agent prompts a working blocked signal and gate code review on an open pr ([#736](https://github.com/pmatos/symphonika/issues/736)) ([e8d854f](https://github.com/pmatos/symphonika/commit/e8d854f465c484ecae0c7cb8ee4396546e2a4a34))
* honor explicit no-action claim for zero-commit expects_pr firings ([#762](https://github.com/pmatos/symphonika/issues/762)) ([40a3e79](https://github.com/pmatos/symphonika/commit/40a3e799f6d3c00e9a17f04d9a8b9d314be51a42))
* propagate fallback-discovered prs into pullRequestObserved ([#761](https://github.com/pmatos/symphonika/issues/761)) ([217a774](https://github.com/pmatos/symphonika/commit/217a77435a8dedb45710901cd6b2d03f76645288))
* reassign trackPullRequest's conflict-preserving owner once it goes terminal ([#753](https://github.com/pmatos/symphonika/issues/753)) ([d934212](https://github.com/pmatos/symphonika/commit/d9342120a1d8228dc13fcbc513b5a464e9471270))
* recheck raw fsm wait-park ownership at the serialized claim boundary ([#743](https://github.com/pmatos/symphonika/issues/743)) ([85cd725](https://github.com/pmatos/symphonika/commit/85cd725c98ef2437a3d2cd4b8db45556c67bcc5f))
* refuse fresh issue claim while a raw fsm run is parked at a wait state ([#735](https://github.com/pmatos/symphonika/issues/735)) ([a7c7c4b](https://github.com/pmatos/symphonika/commit/a7c7c4bef150bddb1b712b7255cf637cac6647a1))
* require branch equality for chain-scoped pr discovery and wait observation ([#755](https://github.com/pmatos/symphonika/issues/755)) ([8297ea4](https://github.com/pmatos/symphonika/commit/8297ea4a00859287f52945c7c0ecb1bbb8c3a099))
* scope pr discovery and wait_for_pr_open by run chain, not branch ([#742](https://github.com/pmatos/symphonika/issues/742)) ([42ffe51](https://github.com/pmatos/symphonika/commit/42ffe51dd38b52f50bd142a7b0322d6229874e41))
* scope wait-state progress guard fingerprint to the matched edge ([#744](https://github.com/pmatos/symphonika/issues/744)) ([00316ce](https://github.com/pmatos/symphonika/commit/00316ce767c776c578d7c54aabad80d9ec28028b))
* verify routine outcome claim urls directly when branch-scoped observation misses them ([#751](https://github.com/pmatos/symphonika/issues/751)) ([b46fe59](https://github.com/pmatos/symphonika/commit/b46fe59c676e69059e943b73f375aab9a92106fc))


### Features

* reinforce codex routine outcome claims with turn/start.outputSchema ([#760](https://github.com/pmatos/symphonika/issues/760)) ([e0e9b6e](https://github.com/pmatos/symphonika/commit/e0e9b6e723b38d64a5edc164740c316ab90f1b0a))
* report error for a PR-expecting routine's unconfirmed commit ([#754](https://github.com/pmatos/symphonika/issues/754)) ([259e879](https://github.com/pmatos/symphonika/commit/259e879f7f96ed20a075d9aa1ee557cc5cff8c9b))

# [0.5.0](https://github.com/pmatos/symphonika/compare/v0.4.0...v0.5.0) (2026-09-06)


### Bug Fixes

* escalate discoverPullRequests to blocked after discovery attempts exhaust ([#717](https://github.com/pmatos/symphonika/issues/717)) ([02b9c80](https://github.com/pmatos/symphonika/commit/02b9c80fe48a58b8edb709fafcbb027693d8d0ec))


### Features

* close duplicate/already-fixed issues from WORKFLOW.md's implement stage ([#718](https://github.com/pmatos/symphonika/issues/718)) ([6bb521f](https://github.com/pmatos/symphonika/commit/6bb521f7e7d4a34416e4ab40da9410f4f6ee5290))
* default project max_in_flight to global.max_in_flight instead of 1 ([#721](https://github.com/pmatos/symphonika/issues/721)) ([25f7184](https://github.com/pmatos/symphonika/commit/25f718468d577fa5689a49fdd17fdaa07c7109a0))
* fill all available slots per tick instead of one fresh dispatch per tick ([#722](https://github.com/pmatos/symphonika/issues/722)) ([2c205f1](https://github.com/pmatos/symphonika/commit/2c205f13f79f67a49f9d661f35353e15d0afb38f))
* support method: add/remove on label_issue workflow action ([#716](https://github.com/pmatos/symphonika/issues/716)) ([e0f1154](https://github.com/pmatos/symphonika/commit/e0f115461332e3cf4b427bb1110552c4e2a2b0bc))

# [0.4.0](https://github.com/pmatos/symphonika/compare/v0.3.0...v0.4.0) (2026-09-06)


### Bug Fixes

* decide a run's branch/workspace once and reuse it on continuation ([#707](https://github.com/pmatos/symphonika/issues/707)) ([6e1edd8](https://github.com/pmatos/symphonika/commit/6e1edd873809714e852d3463af99229041029d71))
* decouple watchdog reconciliation from the daemon poll tick ([#704](https://github.com/pmatos/symphonika/issues/704)) ([3f7f9c3](https://github.com/pmatos/symphonika/commit/3f7f9c39d9b18db8d331fae95a960c2c7f8ff176))
* dedupe issue snapshot rows for fully duplicate project declarations ([#703](https://github.com/pmatos/symphonika/issues/703)) ([1404e36](https://github.com/pmatos/symphonika/commit/1404e3632715d3e3ac1336a2b9ca6182812df726))
* escalate wait_for_pr to sym:blocked after an issue's PR never gets tracked ([#715](https://github.com/pmatos/symphonika/issues/715)) ([9f6e937](https://github.com/pmatos/symphonika/commit/9f6e93794016b1a10b527417ce913e508473ac77))
* freeze isDefinitelyInvalidSystemdMemoryValue scope, close signed-0o/0b gap ([#705](https://github.com/pmatos/symphonika/issues/705)) ([0c2f991](https://github.com/pmatos/symphonika/commit/0c2f991b5d79695989fe36de04bd5ef55f1aaf87))
* link PRs and explain no-PR successes in fan-out email ([#710](https://github.com/pmatos/symphonika/issues/710)) ([42bc882](https://github.com/pmatos/symphonika/commit/42bc882f397bcfa77cf50e2ae86a10d6960b5daf))
* open external github links in a new tab ([#708](https://github.com/pmatos/symphonika/issues/708)) ([fd547f8](https://github.com/pmatos/symphonika/commit/fd547f8a0e923698550e213407ce9dece677b550))
* release sym:claimed/sym:stale on run terminal completion ([#711](https://github.com/pmatos/symphonika/issues/711)) ([b4b3f5e](https://github.com/pmatos/symphonika/commit/b4b3f5e0627f2f7b60b21520e2091431302dba7c))
* serialize failFreshDispatchBeforeProvider's suppression check under dispatchMutex ([#706](https://github.com/pmatos/symphonika/issues/706)) ([cf302e0](https://github.com/pmatos/symphonika/commit/cf302e0212d41561c3e97c3f475dc0a70c403391))


### Features

* add close_issue/label_issue/comment workflow actions ([#712](https://github.com/pmatos/symphonika/issues/712)) ([76ffb15](https://github.com/pmatos/symphonika/commit/76ffb156b04ece9da863ed61e458e7f5ddba4940))

# [0.3.0](https://github.com/pmatos/symphonika/compare/v0.2.0...v0.3.0) (2026-09-03)


### Bug Fixes

* **ci:** retire the ADR-number collision check for date-time-based new ADRs ([#698](https://github.com/pmatos/symphonika/issues/698)) ([27cac65](https://github.com/pmatos/symphonika/commit/27cac6538f0b2ce4ef9840c3046009730d8fed9c))


### Features

* add adopt-pr for attaching orphaned PRs to a Run ([#697](https://github.com/pmatos/symphonika/issues/697)) ([2fb122e](https://github.com/pmatos/symphonika/commit/2fb122ecd394b257ff56d9c98a8fea562b58bd0f))

# [0.2.0](https://github.com/pmatos/symphonika/compare/v0.1.11...v0.2.0) (2026-09-03)


### Bug Fixes

* add watchdog liveness for routine firings ([#622](https://github.com/pmatos/symphonika/issues/622)) ([30f34c2](https://github.com/pmatos/symphonika/commit/30f34c24dfbdb16ccc4dac92d8ad3d9515be7520))
* bias OOM victim selection toward providers ([#624](https://github.com/pmatos/symphonika/issues/624)) ([e1efd58](https://github.com/pmatos/symphonika/commit/e1efd586a7261fc8d1c818ac4ec768c1e49c2fa8))
* bound changing workflow cycles ([#625](https://github.com/pmatos/symphonika/issues/625)) ([80b1aa3](https://github.com/pmatos/symphonika/commit/80b1aa3354bc5d946a0c95c03980bc050f636546))
* bound pre-provider run slot ownership ([#631](https://github.com/pmatos/symphonika/issues/631)) ([42a9d8b](https://github.com/pmatos/symphonika/commit/42a9d8bbd3d92b91ddc6858ba576cba2bd829f6f))
* certify release commits before main push ([#688](https://github.com/pmatos/symphonika/issues/688)) ([dfedc11](https://github.com/pmatos/symphonika/commit/dfedc112741ab147f6713a375fe96dfa94f2599c))
* clean aborted issue worktrees ([#656](https://github.com/pmatos/symphonika/issues/656)) ([3ab35a1](https://github.com/pmatos/symphonika/commit/3ab35a19471a5d31daf812a73d648438023ddd8b))
* defer capacity-refused routine firings instead of skipping them ([#634](https://github.com/pmatos/symphonika/issues/634)) ([4b4ff36](https://github.com/pmatos/symphonika/commit/4b4ff36f6a309438586f958b3036826974a075b4))
* defer routine watchdog alerts until settlement ([#686](https://github.com/pmatos/symphonika/issues/686)) ([4552583](https://github.com/pmatos/symphonika/commit/45525832de222f4fc57ab2a528786a71d2243680))
* detect uncovered wait-state PR signals ([#633](https://github.com/pmatos/symphonika/issues/633)) ([4c90f07](https://github.com/pmatos/symphonika/commit/4c90f0722da0bd348b9cabe0dbbdf4ad054be982))
* enforce deadline during failure commit inspection ([#653](https://github.com/pmatos/symphonika/issues/653)) ([2f24717](https://github.com/pmatos/symphonika/commit/2f2471774bd66306573277c5997af98fffb10758))
* expose future-dated watchdog claims ([#629](https://github.com/pmatos/symphonika/issues/629)) ([ca03d92](https://github.com/pmatos/symphonika/commit/ca03d92467e214b19c119f26b845ec4e8fb5d33d))
* give autonomous runs an explicit build memory budget ([#636](https://github.com/pmatos/symphonika/issues/636)) ([3c884cd](https://github.com/pmatos/symphonika/commit/3c884cd5953326b0096c4d4576b578ed44e2cd33)), closes [#609](https://github.com/pmatos/symphonika/issues/609) [#643](https://github.com/pmatos/symphonika/issues/643) [#644](https://github.com/pmatos/symphonika/issues/644) [#647](https://github.com/pmatos/symphonika/issues/647)
* honor signed and compact memory limits ([#673](https://github.com/pmatos/symphonika/issues/673)) ([de58670](https://github.com/pmatos/symphonika/commit/de5867043194e771fd2c3e197ed3dff0a3aa120d))
* ignore routine hosts in workflow validation ([#689](https://github.com/pmatos/symphonika/issues/689)) ([85c13e7](https://github.com/pmatos/symphonika/commit/85c13e78e4d255c7bfa157fb3072e3d8a53e8e4f))
* keep run deadline active through provider setup ([#655](https://github.com/pmatos/symphonika/issues/655)) ([f65dede](https://github.com/pmatos/symphonika/commit/f65dede10c45917ab21e87c97efdd5c4de8fce11))
* persist shutdown-refused lifecycle work ([#674](https://github.com/pmatos/symphonika/issues/674)) ([29d278d](https://github.com/pmatos/symphonika/commit/29d278d51e1526f115e601e34186581a16bc1065))
* persist unconfirmed provider scope cleanup ([#684](https://github.com/pmatos/symphonika/issues/684)) ([476eb6f](https://github.com/pmatos/symphonika/commit/476eb6f8901fa57e03a3f8e193eeb465ba710a48))
* preserve held routine deferrals on restart ([#660](https://github.com/pmatos/symphonika/issues/660)) ([5af53ee](https://github.com/pmatos/symphonika/commit/5af53ee8551cbd113aa4d5cb589f99540ec03feb))
* preserve omp deferred exit close time ([#672](https://github.com/pmatos/symphonika/issues/672)) ([ebf3e06](https://github.com/pmatos/symphonika/commit/ebf3e0643e0d60640e2f00ca58d3e1319b78ae66))
* preserve piped init-project answers ([#679](https://github.com/pmatos/symphonika/issues/679)) ([37a5930](https://github.com/pmatos/symphonika/commit/37a5930364ded00cfa5c4a6e7404d9711e0ede1b))
* preserve pre-existing worktree registrations ([#675](https://github.com/pmatos/symphonika/issues/675)) ([7dec194](https://github.com/pmatos/symphonika/commit/7dec1940399a577dbe86e3dc5ac154ae69f0ba6b))
* preserve service config validation base ([#685](https://github.com/pmatos/symphonika/issues/685)) ([a6b6ad6](https://github.com/pmatos/symphonika/commit/a6b6ad6967c46ce4b3b0277284bbb715e9669be2))
* prevent redispatch after no-change runs ([#691](https://github.com/pmatos/symphonika/issues/691)) ([3a42a97](https://github.com/pmatos/symphonika/commit/3a42a975f55bb8e37793e58023c5d430a9eb5e08))
* prioritize parked routine deferrals ([#661](https://github.com/pmatos/symphonika/issues/661)) ([e472d1b](https://github.com/pmatos/symphonika/commit/e472d1bbd5c63d15c4d77b77d5cfc266d4a6f47d))
* reconcile post-create run claim failures ([#651](https://github.com/pmatos/symphonika/issues/651)) ([71b5fd6](https://github.com/pmatos/symphonika/commit/71b5fd6effc7fa20a329ba95eb6878e8e442e977))
* redact credentials from issue run evidence ([#630](https://github.com/pmatos/symphonika/issues/630)) ([88fdf80](https://github.com/pmatos/symphonika/commit/88fdf80b448b2696460b78b7b749d59e66692e91))
* release run slot after workspace abort cleanup ([#654](https://github.com/pmatos/symphonika/issues/654)) ([0e88ef0](https://github.com/pmatos/symphonika/commit/0e88ef0e4895bacf99b21c75152f90d369470941))
* remove daemon test timing races ([#626](https://github.com/pmatos/symphonika/issues/626)) ([40aba8d](https://github.com/pmatos/symphonika/commit/40aba8da763851a5c76a4029a16340fba73a5d78))
* report unavailable watchdog policy without snapshot ([#628](https://github.com/pmatos/symphonika/issues/628)) ([1d5aeaa](https://github.com/pmatos/symphonika/commit/1d5aeaad3dcaf86f399530b9c447b2f5f4d914f5))
* scope worktree cleanup to owned registrations ([#676](https://github.com/pmatos/symphonika/issues/676)) ([3ea1008](https://github.com/pmatos/symphonika/commit/3ea100824ea3f442e16a6f1beb17dff360442fdd))
* terminalize permanent merge refusals ([#650](https://github.com/pmatos/symphonika/issues/650)) ([2f3f261](https://github.com/pmatos/symphonika/commit/2f3f2615f52c5daf53d10c87e16469bba6a8867a))
* timestamp omp events at queue ingestion ([#652](https://github.com/pmatos/symphonika/issues/652)) ([1d1f815](https://github.com/pmatos/symphonika/commit/1d1f8156059c9088ec9d2b3970e024dcece1b537))


### Features

* cap provider build parallelism ([#657](https://github.com/pmatos/symphonika/issues/657)) ([cee57d7](https://github.com/pmatos/symphonika/commit/cee57d7d3150a66bcc403d87c625241e7cc280ab))
* surface codex plans and terminal progress ([#680](https://github.com/pmatos/symphonika/issues/680)) ([4fff3fb](https://github.com/pmatos/symphonika/commit/4fff3fb432cd31b0774ef0d1033eb67e33426cff))
* surface recoverable provider stream stalls ([#623](https://github.com/pmatos/symphonika/issues/623)) ([71f425c](https://github.com/pmatos/symphonika/commit/71f425c431109038d790f4bf19a87a269dce14b5))
* warn about provider build memory capacity ([#658](https://github.com/pmatos/symphonika/issues/658)) ([8f7dc51](https://github.com/pmatos/symphonika/commit/8f7dc511279353a3d2a5950b99ddd99f0ccccd99))

## Pre-automation changes

_Recorded before this project adopted automated semantic-release versioning (#646). These changes
are already included in the manually-cut v0.1.0-v0.1.11 releases; this section is kept for
historical reference and will not be modified by future automated releases, which insert their
generated notes above it._

### Breaking changes

- PR-observing raw-FSM `wait` states must cover every settled actionable combination of checks,
  mergeability, unresolved feedback, PR openness, merged state, and review decision. `workflow
  validate`, `doctor`, and reload now reject a transition table that can silently dead-end; pending
  checks, unknown mergeability while the PR is open, and waits whose every PR-observing transition
  is artefact-gated remain parkable — but a merge or an unmerged close landing while a run sits in
  an ordinary `wait` state is itself a settled observation coverage is now required for, since
  GitHub stops recomputing mergeability once a PR closes, merged or not. A transition gating on a
  positive `unresolved_review_threads` count is now rejected outright — it can only ever match that one
  count, so a real PR sitting at a different positive count still dead-ends despite validation
  passing; use `has_unresolved_reviews: true` instead. Coverage checking also now recognizes a bare
  `provider_success: true` transition as a genuine catch-all (the wait poll always sets it —
  `observeWaitPullRequestSignals` — regardless of whether it shares a transition with a PR-signal
  predicate) and skips signal combinations a state's own `complete_when` gate already excludes from
  ever reaching its transitions. See issue #632.
- `builtin:plan-tdd-pr` now gates `planning -> implementing` on the planning agent having written its
  plan file. A planner that returns success without producing `plan_artifact` (new input, default
  `PLAN.md`) takes the template's `blocked` exit instead of advancing to an unplanned implementation
  stage. Set `plan_artifact` to whatever path your plan prompt tells the planner to write. See ADR
  0087.
- The `branch_pushed` and `timeout` predicate names are rejected as unknown predicates. Both were
  accepted by `workflow validate` and evaluated by nothing, so a `when` clause using either never
  matched; the parser's allowlist is now exactly the set of predicates with a live evaluator behind
  them. See ADR 0087.
- Routine declarations now require a service-level `projects: [<name>, ...]` target list. The
  transitional singular `project:` field and per-Project `routines:` lists are rejected with a
  migration error. Routine names must be unique across the Service Config.

### Added

- The Watchdog enforces a wall-clock cap on how long one Issue Run may live. A Run whose age since
  it claimed its Issue reaches `watchdog.max_run_minutes` (new; default 360, `0` disables, and
  overridable per Project) is staled with the new `terminal_reason = "run_timeout"` and its provider
  cancelled. This is the only bound a Run that keeps trickling output cannot satisfy its way past —
  three vow Runs held concurrency slots and provider memory for thirteen hours while never once
  looking idle. `show-run`, the Run-detail page, and `GET /api/runs/:id` render the time remaining
  against the cap. See ADR 0089 and issue #605.
- Dispatch admission now consults the host, not just a run count. Before claiming new work the
  daemon reads Linux's pressure-stall counters (`/proc/pressure/{memory,io}`) and defers while a
  gated resource's `full avg60` is at or above its ceiling — the signal that actually distinguishes
  a thrashing host from a busy one, which neither load average nor the Watchdog can. Configured
  under `global.pressure`; memory is gated at 10% by default, I/O is opt-in (a healthy build host
  sustains an I/O `full avg60` in the 50s), and the gate is inert where PSI is unavailable. A
  deferred Routine Firing records the new `host_pressure` skip reason; `/api/status` reports the
  current verdict and sample. See ADR 0088.
- Spawned providers get a disk-backed `TMPDIR` at `<state.root>/scratch/<run-id>-attempt-<n>`,
  removed when the attempt ends and swept at daemon startup. Previously an agent's build output
  went to the daemon's inherited `/tmp` — a tmpfs on most systemd hosts — where it permanently
  consumed RAM until an operator cleared it by hand. See ADR 0088.
- `symphonika-daemon.slice` and `symphonika-providers.slice` now set `IOWeight` (500 and 50), so a
  provider's build cannot starve the daemon's own writes under disk contention. `doctor` reports an
  installed slice missing the directive as drift; re-run `symphonika service install --force` to
  refresh it.
- The `artifact_exists` predicate is implemented, so a Workflow state can gate its transition on the
  artefact the stage was asked to produce: `when: { artifact_exists: PLAN.md }`, or a sequence for
  "all of these exist". Paths resolve against the Run Workspace and need not be committed; absolute
  and escaping paths are rejected at validation time. Existence only — freshness stays
  `branch_advanced_since_attempt_start`'s job. `wait` and `merge_pr` states evaluate it against the
  Workspace now carried onto the waiting row; a wait state whose predicates are only artefact
  predicates is polled without waiting for a tracked pull request. See ADR 0087.
- A Routine declaration can fan out to multiple explicit Projects. Sibling firings share a durable
  correlation id and produce one grouped per-Project summary after every target finishes or skips.
- CI now publishes a checksummed GitHub Release (`dist/`, `package.json`, `package-lock.json`, plus
  `SHA256SUMS.txt`) on every version tag. An opt-in `self_update: true` Service Config option has the
  daemon check for, stage, smoke-check, and cut over a newer release on its own, draining in-flight
  work before a `systemctl --user restart`-driven cutover. See ADR 0079 and `symphonika service
  rollback`.
- `service install` now generates an optional `EnvironmentFile=` pointing at an `env` file beside the
  selected Service Config, so operator-owned secrets such as `SYMPHONIKA_SMTP_PASSWORD` survive every
  `service install --force`. `doctor` and the self-update regeneration check flag installed units
  that predate the directive. See ADR 0055.

### Fixed

- The raw-FSM Progress Guard now bounds a park-mediated edge even when every round changes its
  observation. Each `(Project, Issue, from state, to state)` edge gets ten accepted claims per
  workflow chain by default, with a per-Project `progress_guard.max_claims_per_edge` override and
  `0` opt-out; identical-observation fingerprinting remains independent. Exhaustion parks the Run
  with distinct operator-visible attention instead of allowing endless no-op pushes to start fresh
  per-Run watchdog budgets. See ADR 0090 and issue #619.
- Run history is partitioned by repository, so retargeting a Project's tracker no longer hides a
  resumable Run. Every Run persists the repository its Issue lived in (`issue_owner`/`issue_repo`,
  backfilled from the stored snapshot URL on upgrade); the newest-Run relation, stale-claim
  liveness, and the shutdown-resume and reconcile identity gates all key on
  `(Project, repository, Issue)`. Previously a Project moved from repository A to B and back had
  B's newer Run suppress A's still-resumable one, leaving A's Issue holding `sym:claimed` with no
  live Run and no automatic recovery; a retarget mid-Run could also cancel a live Run with
  `closed_issue` on a same-numbered Issue in the wrong repository. A Run whose origin cannot be
  determined (a legacy row, a non-GitHub tracker) is treated exactly as before. See ADR 0089.
- A daemon restart no longer strands the Issues it was working. Runs cancelled with
  `daemon_shutdown` are resumed on the next boot at the Workflow state they were executing, reusing
  their Workspace and Issue Branch; a Run cancelled before it had a Workflow state releases
  `sym:claimed` so the Issue returns to fresh dispatch. Stale-claim detection no longer marks an
  Issue whose Run is awaiting that resumption, and a resumed Issue has any `sym:stale` an earlier
  boot wrote cleared. Previously every restart — including an unattended `self_update` — left its
  in-flight Issues carrying `sym:claimed` + `sym:stale`, which every Project's `labels_none`
  excludes, with no automatic way back. See ADR 0088.
- A due recurring Routine Target now holds its original clock event when its selected provider
  adapter is not registered, warns on each daemon tick, and resumes that event after registration
  instead of silently advancing the schedule.
