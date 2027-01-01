import { createRouter, createWebHistory } from 'vue-router'
import i18n from './i18n/index.js'
import { termsAliasPaths, termsPath, termsSlugs } from './data/termsRoutes.js'

const LOCALES = ['uk', 'en']

const SITE_NAME = 'Zorya Tech Studio'
const DEFAULT_DESCRIPTION =
  'Zorya Tech Studio — Independent mobile app studio. We craft mobile experiences with care.'

const routes = [
  { path: '/:locale', name: 'home', component: () => import('./pages/HomePage.vue') },
  {
    path: '/:locale/privacy',
    name: 'privacy',
    component: () => import('./pages/PrivacyPage.vue'),
    meta: { titleKey: 'privacy.title' },
  },
  {
    path: '/:locale/projects',
    name: 'projects',
    component: () => import('./pages/ProjectsPage.vue'),
    meta: { titleKey: 'projects.title' },
  },
  {
    path: '/:locale/services',
    name: 'services',
    component: () => import('./pages/ServicesPage.vue'),
    meta: { titleKey: 'services.meta_title', descriptionKey: 'services.meta_description' },
  },
  {
    path: '/:locale/watch-faces',
    name: 'watch-faces',
    component: () => import('./pages/WatchFacesPage.vue'),
    meta: { titleKey: 'watchfaces.title', descriptionKey: 'watchfaces.meta_description' },
  },
  {
    path: '/:locale/tools',
    name: 'tools',
    component: () => import('./pages/ToolsPage.vue'),
    meta: { titleKey: 'tools.title', descriptionKey: 'tools.meta_description' },
  },
  {
    path: '/:locale/qr-code-to-phone/privacy-policy',
    name: 'qr-code-to-phone-privacy',
    component: () => import('./pages/extensions/QrCodeToPhonePrivacyPage.vue'),
    meta: { titleKey: 'qrCodeToPhone.privacy.title', app: 'qr-code-to-phone' },
  },
  // App-specific routes
  {
    path: '/:locale/fpv-drone-builder/privacy-policy',
    name: 'fpv-drone-builder-privacy',
    component: () => import('./pages/apps/fpv-drone-builder/FpvDroneBuilderPrivacyPage.vue'),
    meta: { titleKey: 'fpvDroneBuilder.privacy.title', app: 'fpv-drone-builder' },
  },
  {
    path: '/:locale/part107-drone-test/privacy-policy',
    name: 'part107-drone-test-privacy',
    component: () => import('./pages/apps/part107-drone-test/Part107DronePrivacyPage.vue'),
    meta: { titleKey: 'part107Drone.privacy.title', app: 'part107-drone-test' },
  },
  {
    path: '/:locale/medical-terminology/privacy-policy',
    name: 'medical-terminology-privacy',
    component: () => import('./pages/apps/medical-terminology/MedicalTerminologyPrivacyPage.vue'),
    meta: { titleKey: 'medicalTerminology.privacy.title', app: 'medical-terminology' },
  },
  {
    path: '/:locale/ged-practice-test/privacy-policy',
    name: 'ged-practice-test-privacy',
    component: () => import('./pages/apps/ged-practice-test/GedPracticeTestPrivacyPage.vue'),
    meta: { titleKey: 'gedPracticeTest.privacy.title', app: 'ged-practice-test' },
  },
  {
    path: '/:locale/ember-swarm/privacy-policy',
    name: 'ember-swarm-privacy',
    component: () => import('./pages/apps/ember-swarm/EmberSwarmPrivacyPage.vue'),
    meta: { titleKey: 'emberSwarm.privacy.title', app: 'ember-swarm' },
  },
  {
    path: '/:locale/boat-lights/privacy-policy',
    name: 'boat-lights-privacy',
    component: () => import('./pages/apps/boat-lights/BoatLightsPrivacyPage.vue'),
    meta: { titleKey: 'boatLights.privacy.title', app: 'boat-lights' },
  },
  {
    path: '/:locale/ham-radio-exam/privacy-policy',
    name: 'ham-radio-exam-privacy',
    component: () => import('./pages/apps/ham-radio-exam/HamRadioExamPrivacyPage.vue'),
    meta: { titleKey: 'hamRadioExam.privacy.title', app: 'ham-radio-exam' },
  },
  {
    path: '/:locale/cdl-permit-test/privacy-policy',
    name: 'cdl-permit-test-privacy',
    component: () => import('./pages/apps/cdl-permit-test/CdlPermitTestPrivacyPage.vue'),
    meta: { titleKey: 'cdlPermitTest.privacy.title', app: 'cdl-permit-test' },
  },
  {
    path: '/:locale/briscola/privacy-policy',
    name: 'briscola-privacy',
    component: () => import('./pages/apps/briscola/BriscolaPrivacyPage.vue'),
    meta: { titleKey: 'briscola.privacy.title', app: 'briscola' },
  },
  {
    path: '/:locale/piano-tuner/privacy-policy',
    name: 'piano-tuner-privacy',
    component: () => import('./pages/apps/piano-tuner/PianoTunerPrivacyPage.vue'),
    meta: { titleKey: 'pianoTuner.privacy.title', app: 'piano-tuner' },
  },
  {
    path: '/:locale/irish-dance-3d/privacy-policy',
    name: 'irish-dance-3d-privacy',
    component: () => import('./pages/apps/irish-dance-3d/IrishDance3dPrivacyPage.vue'),
    meta: { titleKey: 'irishDance3d.privacy.title', app: 'irish-dance-3d' },
  },
  {
    path: '/:locale/telescope-eyepiece/privacy-policy',
    name: 'telescope-eyepiece-privacy',
    component: () => import('./pages/apps/telescope-eyepiece/TelescopeEyepiecePrivacyPage.vue'),
    meta: { titleKey: 'telescopeEyepiece.privacy.title', app: 'telescope-eyepiece' },
  },
  {
    path: '/telescope-eyepiece/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/telescope-eyepiece/privacy-policy`,
  },
  {
    path: '/:locale/cnc-lathe-trainer/privacy-policy',
    name: 'cnc-lathe-trainer-privacy',
    component: () => import('./pages/apps/cnc-lathe-trainer/CncLatheTrainerPrivacyPage.vue'),
    meta: { titleKey: 'cncLatheTrainer.privacy.title', app: 'cnc-lathe-trainer' },
  },
  {
    path: '/cnc-lathe-trainer/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/cnc-lathe-trainer/privacy-policy`,
  },
  {
    path: '/:locale/ladder-logic-lab/privacy-policy',
    name: 'ladder-logic-lab-privacy',
    component: () => import('./pages/apps/ladder-logic-lab/LadderLogicLabPrivacyPage.vue'),
    meta: { titleKey: 'ladderLogicLab.privacy.title', app: 'ladder-logic-lab' },
  },
  {
    path: '/ladder-logic-lab/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/ladder-logic-lab/privacy-policy`,
  },
  {
    path: '/:locale/pipefitter-iso/privacy-policy',
    name: 'pipefitter-iso-privacy',
    component: () => import('./pages/apps/pipefitter-iso/PipefitterIsoPrivacyPage.vue'),
    meta: { titleKey: 'pipefitterIso.privacy.title', app: 'pipefitter-iso' },
  },
  {
    path: '/pipefitter-iso/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/pipefitter-iso/privacy-policy`,
  },
  {
    path: '/:locale/trombone/privacy-policy',
    name: 'trombone-privacy',
    component: () => import('./pages/apps/trombone/TrombonePrivacyPage.vue'),
    meta: { titleKey: 'trombone.privacy.title', app: 'trombone' },
  },
  {
    path: '/trombone/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/trombone/privacy-policy`,
  },
  {
    path: '/:locale/french-horn/privacy-policy',
    name: 'french-horn-privacy',
    component: () => import('./pages/apps/french-horn/FrenchHornPrivacyPage.vue'),
    meta: { titleKey: 'frenchHorn.privacy.title', app: 'french-horn' },
  },
  {
    path: '/french-horn/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/french-horn/privacy-policy`,
  },
  {
    path: '/:locale/oboe-bassoon/privacy-policy',
    name: 'oboe-bassoon-privacy',
    component: () => import('./pages/apps/oboe-bassoon/OboeBassoonPrivacyPage.vue'),
    meta: { titleKey: 'oboeBassoon.privacy.title', app: 'oboe-bassoon' },
  },
  {
    path: '/oboe-bassoon/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/oboe-bassoon/privacy-policy`,
  },
  {
    path: '/:locale/lyre-harp/privacy-policy',
    name: 'lyre-harp-privacy',
    component: () => import('./pages/apps/lyre-harp/LyreHarpPrivacyPage.vue'),
    meta: { titleKey: 'lyreHarp.privacy.title', app: 'lyre-harp' },
  },
  {
    path: '/lyre-harp/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/lyre-harp/privacy-policy`,
  },
  {
    path: '/:locale/draw-music/privacy-policy',
    name: 'draw-music-privacy',
    component: () => import('./pages/apps/draw-music/DrawMusicPrivacyPage.vue'),
    meta: { titleKey: 'drawMusic.privacy.title', app: 'draw-music' },
  },
  {
    path: '/draw-music/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/draw-music/privacy-policy`,
  },
  {
    path: '/:locale/nato-phonetic-alphabet/privacy-policy',
    name: 'nato-phonetic-alphabet-privacy',
    component: () =>
      import('./pages/apps/nato-phonetic-alphabet/NatoPhoneticAlphabetPrivacyPage.vue'),
    meta: { titleKey: 'natoPhoneticAlphabet.privacy.title', app: 'nato-phonetic-alphabet' },
  },
  {
    path: '/nato-phonetic-alphabet/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/nato-phonetic-alphabet/privacy-policy`,
  },
  {
    path: '/:locale/maritime-signal-flags/privacy-policy',
    name: 'maritime-signal-flags-privacy',
    component: () =>
      import('./pages/apps/maritime-signal-flags/MaritimeSignalFlagsPrivacyPage.vue'),
    meta: { titleKey: 'maritimeSignalFlags.privacy.title', app: 'maritime-signal-flags' },
  },
  {
    path: '/maritime-signal-flags/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/maritime-signal-flags/privacy-policy`,
  },
  {
    path: '/:locale/command-line-lab/privacy-policy',
    name: 'command-line-lab-privacy',
    component: () => import('./pages/apps/command-line-lab/CommandLineLabPrivacyPage.vue'),
    meta: { titleKey: 'commandLineLab.privacy.title', app: 'command-line-lab' },
  },
  {
    path: '/command-line-lab/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/command-line-lab/privacy-policy`,
  },
  {
    path: '/:locale/essential-oils/privacy-policy',
    name: 'essential-oils-privacy',
    component: () => import('./pages/apps/essential-oils/EssentialOilsPrivacyPage.vue'),
    meta: { titleKey: 'essentialOils.privacy.title', app: 'essential-oils' },
  },
  {
    path: '/essential-oils/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/essential-oils/privacy-policy`,
  },
  {
    path: '/:locale/reflexology-map/privacy-policy',
    name: 'reflexology-map-privacy',
    component: () => import('./pages/apps/reflexology-map/ReflexologyMapPrivacyPage.vue'),
    meta: { titleKey: 'reflexologyMap.privacy.title', app: 'reflexology-map' },
  },
  {
    path: '/reflexology-map/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/reflexology-map/privacy-policy`,
  },
  {
    path: '/:locale/bird-card-game/privacy-policy',
    name: 'bird-card-game-privacy',
    component: () => import('./pages/apps/bird-card-game/BirdCardGamePrivacyPage.vue'),
    meta: { titleKey: 'birdCardGame.privacy.title', app: 'bird-card-game' },
  },
  {
    path: '/bird-card-game/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/bird-card-game/privacy-policy`,
  },
  {
    path: '/:locale/learn-sql-queries/privacy-policy',
    name: 'learn-sql-queries-privacy',
    component: () => import('./pages/apps/learn-sql-queries/LearnSqlQueriesPrivacyPage.vue'),
    meta: { titleKey: 'learnSqlQueries.privacy.title', app: 'learn-sql-queries' },
  },
  {
    path: '/learn-sql-queries/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/learn-sql-queries/privacy-policy`,
  },
  {
    path: '/:locale/oud/privacy-policy',
    name: 'oud-privacy',
    component: () => import('./pages/apps/oud/OudPrivacyPage.vue'),
    meta: { titleKey: 'oud.privacy.title', app: 'oud' },
  },
  {
    path: '/:locale/resin-calculator/privacy-policy',
    name: 'resin-calculator-privacy',
    component: () => import('./pages/apps/resin-calculator/ResinCalculatorPrivacyPage.vue'),
    meta: { titleKey: 'resinCalculator.privacy.title', app: 'resin-calculator' },
  },
  {
    path: '/:locale/japanese-walking/privacy-policy',
    name: 'japanese-walking-privacy',
    component: () => import('./pages/apps/japanese-walking/JapaneseWalkingPrivacyPage.vue'),
    meta: { titleKey: 'japaneseWalking.privacy.title', app: 'japanese-walking' },
  },
  {
    path: '/:locale/tonguedrum/privacy-policy',
    name: 'tonguedrum-privacy',
    component: () => import('./pages/apps/tonguedrum/TonguedrumPrivacyPage.vue'),
    meta: { titleKey: 'tonguedrum.privacy.title', app: 'tonguedrum' },
  },
  {
    path: '/:locale/harmonica/privacy-policy',
    name: 'harmonica-privacy',
    component: () => import('./pages/apps/harmonica/HarmonicaPrivacyPage.vue'),
    meta: { titleKey: 'harmonica.privacy.title', app: 'harmonica' },
  },
  {
    path: '/:locale/saxophone/privacy-policy',
    name: 'saxophone-privacy',
    component: () => import('./pages/apps/saxophone/SaxophonePrivacyPage.vue'),
    meta: { titleKey: 'saxophone.privacy.title', app: 'saxophone' },
  },
  {
    path: '/:locale/harmonium/privacy-policy',
    name: 'harmonium-privacy',
    component: () => import('./pages/apps/harmonium/HarmoniumPrivacyPage.vue'),
    meta: { titleKey: 'harmonium.privacy.title', app: 'harmonium' },
  },
  {
    path: '/:locale/ocarina/privacy-policy',
    name: 'ocarina-privacy',
    component: () => import('./pages/apps/ocarina/OcarinaPrivacyPage.vue'),
    meta: { titleKey: 'ocarina.privacy.title', app: 'ocarina' },
  },
  {
    path: '/:locale/baglama/privacy-policy',
    name: 'baglama-privacy',
    component: () => import('./pages/apps/baglama/BaglamaPrivacyPage.vue'),
    meta: { titleKey: 'baglama.privacy.title', app: 'baglama' },
  },
  {
    path: '/:locale/trumpet-fingering/privacy-policy',
    name: 'trumpet-fingering-privacy',
    component: () => import('./pages/apps/trumpet-fingering/TrumpetFingeringPrivacyPage.vue'),
    meta: { titleKey: 'trumpetFingering.privacy.title', app: 'trumpet-fingering' },
  },
  {
    path: '/:locale/pinochle/privacy-policy',
    name: 'pinochle-privacy',
    component: () => import('./pages/apps/pinochle/PinochlePrivacyPage.vue'),
    meta: { titleKey: 'pinochle.privacy.title', app: 'pinochle' },
  },
  {
    path: '/:locale/harbor-noir/privacy-policy',
    name: 'harbor-noir-privacy',
    component: () => import('./pages/apps/harbor-noir/HarborNoirPrivacyPage.vue'),
    meta: { titleKey: 'harborNoir.privacy.title', app: 'harbor-noir' },
  },
  {
    path: '/:locale/english-idioms/privacy-policy',
    name: 'english-idioms-privacy',
    component: () => import('./pages/apps/english-idioms/EnglishIdiomsPrivacyPage.vue'),
    meta: { titleKey: 'englishIdioms.privacy.title', app: 'english-idioms' },
  },
  {
    path: '/:locale/spectrum-analyzer/privacy-policy',
    name: 'spectrum-analyzer-privacy',
    component: () => import('./pages/apps/spectrum-analyzer/SpectrumAnalyzerPrivacyPage.vue'),
    meta: { titleKey: 'spectrumAnalyzer.privacy.title', app: 'spectrum-analyzer' },
  },
  {
    path: '/:locale/metal-detector/privacy-policy',
    name: 'metal-detector-privacy',
    component: () => import('./pages/apps/metal-detector/MetalDetectorPrivacyPage.vue'),
    meta: { titleKey: 'metalDetector.privacy.title', app: 'metal-detector' },
  },
  {
    path: '/:locale/pyramid-cube-solver/privacy-policy',
    name: 'pyramid-cube-solver-privacy',
    component: () => import('./pages/apps/pyramid-cube-solver/PyramidCubeSolverPrivacyPage.vue'),
    meta: { titleKey: 'pyramidCubeSolver.privacy.title', app: 'pyramid-cube-solver' },
  },
  {
    path: '/:locale/birthdate-hub/privacy-policy',
    name: 'birthdate-hub-privacy',
    component: () => import('./pages/apps/birthdate-hub/BirthdateHubPrivacyPage.vue'),
    meta: { titleKey: 'birthdateHub.privacy.title', app: 'birthdate-hub' },
  },
  {
    path: '/:locale/denglisch/privacy-policy',
    name: 'denglisch-privacy',
    component: () => import('./pages/apps/denglisch/DenglischPrivacyPage.vue'),
    meta: { titleKey: 'denglisch.privacy.title', app: 'denglisch' },
  },
  {
    path: '/:locale/charging-speed/privacy-policy',
    name: 'charging-speed-privacy',
    component: () => import('./pages/apps/charging-speed/ChargingSpeedPrivacyPage.vue'),
    meta: { titleKey: 'chargingSpeed.privacy.title', app: 'charging-speed' },
  },
  {
    path: '/:locale/survival-guide/privacy-policy',
    name: 'survival-guide-privacy',
    component: () => import('./pages/apps/survival-guide/SurvivalGuidePrivacyPage.vue'),
    meta: { titleKey: 'survivalGuide.privacy.title', app: 'survival-guide' },
  },
  {
    path: '/:locale/crochet-row-counter/privacy-policy',
    name: 'crochet-row-counter-privacy',
    component: () => import('./pages/apps/crochet-row-counter/CrochetRowCounterPrivacyPage.vue'),
    meta: { titleKey: 'crochetRowCounter.privacy.title', app: 'crochet-row-counter' },
  },
  {
    path: '/:locale/vocal-range-test/privacy-policy',
    name: 'vocal-range-test-privacy',
    component: () => import('./pages/apps/vocal-range-test/VocalRangeTestPrivacyPage.vue'),
    meta: { titleKey: 'vocalRangeTest.privacy.title', app: 'vocal-range-test' },
  },
  {
    path: '/:locale/recorder-fingering/privacy-policy',
    name: 'recorder-fingering-privacy',
    component: () => import('./pages/apps/recorder-fingering/RecorderFingeringPrivacyPage.vue'),
    meta: { titleKey: 'recorderFingering.privacy.title', app: 'recorder-fingering' },
  },
  {
    path: '/:locale/cube-solver-3d/privacy-policy',
    name: 'cube-solver-3d-privacy',
    component: () => import('./pages/apps/cube-solver-3d/CubeSolver3dPrivacyPage.vue'),
    meta: { titleKey: 'cubeSolver3d.privacy.title', app: 'cube-solver-3d' },
  },
  {
    path: '/:locale/kpop-dance-3d/privacy-policy',
    name: 'kpop-dance-3d-privacy',
    component: () => import('./pages/apps/kpop-dance-3d/KpopDance3dPrivacyPage.vue'),
    meta: { titleKey: 'kpopDance3d.privacy.title', app: 'kpop-dance-3d' },
  },
  {
    path: '/:locale/kalimba-tuner/privacy-policy',
    name: 'kalimba-tuner-privacy',
    component: () => import('./pages/apps/kalimba-tuner/KalimbaTunerPrivacyPage.vue'),
    meta: { titleKey: 'kalimbaTuner.privacy.title', app: 'kalimba-tuner' },
  },
  {
    path: '/:locale/ballet-beginners/privacy-policy',
    name: 'ballet-beginners-privacy',
    component: () => import('./pages/apps/ballet-beginners/BalletBeginnersPrivacyPage.vue'),
    meta: { titleKey: 'balletBeginners.privacy.title', app: 'ballet-beginners' },
  },
  {
    path: '/:locale/kings-corner/privacy-policy',
    name: 'kings-corner-privacy',
    component: () => import('./pages/apps/kings-corner/KingsCornerPrivacyPage.vue'),
    meta: { titleKey: 'kingsCorner.privacy.title', app: 'kings-corner' },
  },
  {
    path: '/:locale/line-dance/privacy-policy',
    name: 'line-dance-privacy',
    component: () => import('./pages/apps/line-dance/LineDancePrivacyPage.vue'),
    meta: { titleKey: 'lineDance.privacy.title', app: 'line-dance' },
  },
  {
    path: '/:locale/tile-calculator/privacy-policy',
    name: 'tile-calculator-privacy',
    component: () => import('./pages/apps/tile-calculator/TileCalculatorPrivacyPage.vue'),
    meta: { titleKey: 'tileCalculator.privacy.title', app: 'tile-calculator' },
  },
  {
    path: '/:locale/mexican-train/privacy-policy',
    name: 'mexican-train-privacy',
    component: () => import('./pages/apps/mexican-train/MexicanTrainPrivacyPage.vue'),
    meta: { titleKey: 'mexicanTrain.privacy.title', app: 'mexican-train' },
  },
  {
    path: '/:locale/bluetooth-finder/privacy-policy',
    name: 'bluetooth-finder-privacy',
    component: () => import('./pages/apps/bluetooth-finder/BluetoothFinderPrivacyPage.vue'),
    meta: { titleKey: 'bluetoothFinder.privacy.title', app: 'bluetooth-finder' },
  },
  {
    path: '/:locale/chicken-egg-tracker/privacy-policy',
    name: 'chicken-egg-tracker-privacy',
    component: () => import('./pages/apps/chicken-egg-tracker/ChickenEggTrackerPrivacyPage.vue'),
    meta: { titleKey: 'chickenEggTracker.privacy.title', app: 'chicken-egg-tracker' },
  },
  {
    path: '/:locale/pickleball-scorekeeper/privacy-policy',
    name: 'pickleball-scorekeeper-privacy',
    component: () =>
      import('./pages/apps/pickleball-scorekeeper/PickleballScorekeeperPrivacyPage.vue'),
    meta: { titleKey: 'pickleballScorekeeper.privacy.title', app: 'pickleball-scorekeeper' },
  },
  {
    path: '/:locale/cat-jam/privacy-policy',
    name: 'cat-jam-privacy',
    component: () => import('./pages/apps/cat-jam/CatJamPrivacyPage.vue'),
    meta: { titleKey: 'catJam.privacy.title', app: 'cat-jam' },
  },
  {
    path: '/:locale/rabbit-care/privacy-policy',
    name: 'rabbit-care-privacy',
    component: () => import('./pages/apps/rabbit-care/RabbitCarePrivacyPage.vue'),
    meta: { titleKey: 'rabbitCare.privacy.title', app: 'rabbit-care' },
  },
  {
    path: '/:locale/lofi-generator/privacy-policy',
    name: 'lofi-generator-privacy',
    component: () => import('./pages/apps/lofi-generator/LofiGeneratorPrivacyPage.vue'),
    meta: { titleKey: 'lofiGenerator.privacy.title', app: 'lofi-generator' },
  },
  {
    path: '/:locale/biblia-almeida/privacy-policy',
    name: 'biblia-almeida-privacy',
    component: () => import('./pages/apps/biblia-almeida/BibliaAlmeidaPrivacyPage.vue'),
    meta: { titleKey: 'bibliaAlmeida.privacy.title', app: 'biblia-almeida' },
  },
  {
    path: '/:locale/guitar-tuner/privacy-policy',
    name: 'guitar-tuner-privacy',
    component: () => import('./pages/apps/guitar-tuner/GuitarTunerPrivacyPage.vue'),
    meta: { titleKey: 'guitarTuner.privacy.title', app: 'guitar-tuner' },
  },
  {
    path: '/:locale/kpop-piano/privacy-policy',
    name: 'kpop-piano-privacy',
    component: () => import('./pages/apps/kpop-piano/KpopPianoPrivacyPage.vue'),
    meta: { titleKey: 'kpopPiano.privacy.title', app: 'kpop-piano' },
  },
  {
    path: '/:locale/biblia-reina-valera/privacy-policy',
    name: 'biblia-reina-valera-privacy',
    component: () => import('./pages/apps/biblia-reina-valera/BibliaReinaValeraPrivacyPage.vue'),
    meta: { titleKey: 'bibliaReinaValera.privacy.title', app: 'biblia-reina-valera' },
  },
  {
    path: '/:locale/learn-excel-offline/privacy-policy',
    name: 'learn-excel-offline-privacy',
    component: () => import('./pages/apps/learn-excel-offline/LearnExcelOfflinePrivacyPage.vue'),
    meta: { titleKey: 'learnExcelOffline.privacy.title', app: 'learn-excel-offline' },
  },
  {
    path: '/:locale/cat-training-care/privacy-policy',
    name: 'cat-training-care-privacy',
    component: () => import('./pages/apps/cat-training-care/CatTrainingCarePrivacyPage.vue'),
    meta: { titleKey: 'catTrainingCare.privacy.title', app: 'cat-training-care' },
  },
  {
    path: '/:locale/braille-alphabet/privacy-policy',
    name: 'braille-alphabet-privacy',
    component: () => import('./pages/apps/braille-alphabet/BrailleAlphabetPrivacyPage.vue'),
    meta: { titleKey: 'brailleAlphabet.privacy.title', app: 'braille-alphabet' },
  },
  {
    path: '/:locale/morse-code/privacy-policy',
    name: 'morse-code-privacy',
    component: () => import('./pages/apps/morse-code/MorseCodePrivacyPage.vue'),
    meta: { titleKey: 'morseCode.privacy.title', app: 'morse-code' },
  },
  {
    path: '/:locale/pool-chemistry/privacy-policy',
    name: 'pool-chemistry-privacy',
    component: () => import('./pages/apps/pool-chemistry/PoolChemistryPrivacyPage.vue'),
    meta: { titleKey: 'poolChemistry.privacy.title', app: 'pool-chemistry' },
  },
  {
    path: '/:locale/five-tibetan-rites/privacy-policy',
    name: 'five-tibetan-rites-privacy',
    component: () => import('./pages/apps/five-tibetan-rites/FiveTibetanRitesPrivacyPage.vue'),
    meta: { titleKey: 'fiveTibetanRites.privacy.title', app: 'five-tibetan-rites' },
  },
  {
    path: '/:locale/financial-calculators/privacy-policy',
    name: 'financial-calculators-privacy',
    component: () =>
      import('./pages/apps/financial-calculators/FinancialCalculatorsPrivacyPage.vue'),
    meta: { titleKey: 'financialCalculators.privacy.title', app: 'financial-calculators' },
  },
  {
    path: '/:locale/hvac-calculator/privacy-policy',
    name: 'hvac-calculator-privacy',
    component: () => import('./pages/apps/hvac-calculator/HvacCalculatorPrivacyPage.vue'),
    meta: { titleKey: 'hvacCalculator.privacy.title', app: 'hvac-calculator' },
  },
  {
    path: '/:locale/slavic-mythology/privacy-policy',
    name: 'slavic-mythology-privacy',
    component: () => import('./pages/apps/slavic-mythology/SlavicMythologyPrivacyPage.vue'),
    meta: { titleKey: 'slavicMythology.privacy.title', app: 'slavic-mythology' },
  },
  {
    path: '/:locale/angel-numbers/privacy-policy',
    name: 'angel-numbers-privacy',
    component: () => import('./pages/apps/angel-numbers/AngelNumbersPrivacyPage.vue'),
    meta: { titleKey: 'angelNumbers.privacy.title', app: 'angel-numbers' },
  },
  {
    path: '/:locale/antysurzhyk/privacy-policy',
    name: 'antysurzhyk-privacy',
    component: () => import('./pages/apps/antysurzhyk/AntysurzhykPrivacyPage.vue'),
    meta: { titleKey: 'antysurzhyk.privacy.title', app: 'antysurzhyk' },
  },
  {
    path: '/:locale/parrot-training/privacy-policy',
    name: 'parrot-training-privacy',
    component: () => import('./pages/apps/parrot-training/ParrotTrainingPrivacyPage.vue'),
    meta: { titleKey: 'parrotTraining.privacy.title', app: 'parrot-training' },
  },
  {
    path: '/:locale/lux-meter/privacy-policy',
    name: 'lux-meter-privacy',
    component: () => import('./pages/apps/lux-meter/LuxMeterPrivacyPage.vue'),
    meta: { titleKey: 'luxMeter.privacy.title', app: 'lux-meter' },
  },
  {
    path: '/:locale/hair-care-routine/privacy-policy',
    name: 'hair-care-routine-privacy',
    component: () => import('./pages/apps/hair-care-routine/HairCareRoutinePrivacyPage.vue'),
    meta: { titleKey: 'hairCareRoutine.privacy.title', app: 'hair-care-routine' },
  },
  {
    path: '/:locale/molemap/privacy-policy',
    name: 'molemap-privacy',
    component: () => import('./pages/apps/molemap/MoleMapPrivacyPage.vue'),
    meta: { titleKey: 'molemap.privacy.title', app: 'molemap' },
  },
  {
    path: '/:locale/molemap/disclaimer',
    name: 'molemap-disclaimer',
    component: () => import('./pages/apps/molemap/MoleMapDisclaimerPage.vue'),
    meta: { titleKey: 'molemap.disclaimer.title', app: 'molemap' },
  },
  {
    path: '/:locale/health-calculator/privacy-policy',
    name: 'health-calculator-privacy',
    component: () => import('./pages/apps/health-calculator/HealthCalculatorPrivacyPage.vue'),
    meta: { titleKey: 'healthCalculator.privacy.title', app: 'health-calculator' },
  },
  {
    path: '/:locale/health-calculator/disclaimer',
    name: 'health-calculator-disclaimer',
    component: () => import('./pages/apps/health-calculator/HealthCalculatorDisclaimerPage.vue'),
    meta: { titleKey: 'healthCalculator.disclaimer.title', app: 'health-calculator' },
  },
  {
    path: '/:locale/markdown-reader/privacy-policy',
    name: 'markdown-reader-privacy',
    component: () => import('./pages/apps/markdown-reader/MarkdownReaderPrivacyPage.vue'),
    meta: { titleKey: 'markdownReader.privacy.title', app: 'markdown-reader' },
  },
  {
    path: '/:locale/wire-size-calc/privacy-policy',
    name: 'wire-size-calc-privacy',
    component: () => import('./pages/apps/wire-size-calc/WireSizeCalcPrivacyPage.vue'),
    meta: {
      titleKey: 'wireSizeCalc.privacy.title',
      app: 'wire-size-calc',
    },
  },
  {
    path: '/:locale/tire-size-calculator/privacy-policy',
    name: 'tire-size-calculator-privacy',
    component: () => import('./pages/apps/tire-size-calculator/TireSizeCalculatorPrivacyPage.vue'),
    meta: {
      titleKey: 'tireSizeDecoder.privacy.title',
      app: 'tire-size-calculator',
    },
  },
  {
    path: '/:locale/truck-fault-codes/privacy-policy',
    name: 'truck-fault-codes-privacy',
    component: () => import('./pages/apps/truck-fault-codes/TruckFaultCodesPrivacyPage.vue'),
    meta: {
      titleKey: 'truckFaultCodes.privacy.title',
      app: 'truck-fault-codes',
    },
  },
  {
    path: '/:locale/runes/privacy-policy',
    name: 'runes-privacy',
    component: () => import('./pages/apps/runes/RunesPrivacyPage.vue'),
    meta: { titleKey: 'runes.privacy.title', app: 'runes' },
  },
  {
    path: '/:locale/taro/privacy-policy',
    name: 'taro-privacy',
    component: () => import('./pages/apps/taro/TaroPrivacyPage.vue'),
    meta: { titleKey: 'taro.privacy.title', app: 'taro' },
  },
  {
    path: '/:locale/starguide/privacy-policy',
    name: 'starguide-privacy',
    component: () => import('./pages/apps/starguide/StarGuidePrivacyPage.vue'),
    meta: { titleKey: 'starguide.privacy.title', app: 'starguide' },
  },
  {
    path: '/:locale/senso/privacy-policy',
    name: 'senso-privacy',
    component: () => import('./pages/apps/senso/SensoPrivacyPage.vue'),
    meta: { titleKey: 'senso.privacy.title', app: 'senso' },
  },
  {
    path: '/:locale/movogra/privacy-policy',
    name: 'movogra-privacy',
    component: () => import('./pages/apps/movogra/MovograPrivacyPage.vue'),
    meta: { titleKey: 'movogra.privacy.title', app: 'movogra' },
  },
  {
    path: '/:locale/ytaudit/privacy-policy',
    name: 'ytaudit-privacy',
    component: () => import('./pages/apps/ytaudit/YtAuditPrivacyPage.vue'),
    meta: { titleKey: 'ytaudit.privacy.title', app: 'ytaudit' },
  },
  {
    path: '/:locale/proverb/privacy-policy',
    name: 'proverb-privacy',
    component: () => import('./pages/apps/proverb/ProverbPrivacyPage.vue'),
    meta: { titleKey: 'proverb.privacy.title', app: 'proverb' },
  },
  {
    path: '/:locale/alias/privacy-policy',
    name: 'alias-privacy',
    component: () => import('./pages/apps/alias/AliasPrivacyPage.vue'),
    meta: { titleKey: 'alias.privacy.title', app: 'alias' },
  },
  {
    path: '/:locale/auto-obd2/privacy-policy',
    name: 'auto-obd2-privacy',
    component: () => import('./pages/apps/auto-obd2/AutoObd2PrivacyPage.vue'),
    meta: { titleKey: 'autoObd2.privacy.title', app: 'auto-obd2' },
  },
  {
    path: '/:locale/hueroom/privacy-policy',
    name: 'hueroom-privacy',
    component: () => import('./pages/apps/hueroom/HueRoomPrivacyPage.vue'),
    meta: { titleKey: 'hueroom.privacy.title', app: 'hueroom' },
  },
  {
    path: '/:locale/sudokulens/privacy-policy',
    name: 'sudokulens-privacy',
    component: () => import('./pages/apps/sudokulens/SudokuLensPrivacyPage.vue'),
    meta: { titleKey: 'sudokulens.privacy.title', app: 'sudokulens' },
  },
  {
    path: '/:locale/chromatic/privacy-policy',
    name: 'chromatic-privacy',
    component: () => import('./pages/apps/chromatic/ChromaticPrivacyPage.vue'),
    meta: { titleKey: 'chromatic.privacy.title', app: 'chromatic' },
  },
  {
    path: '/:locale/minesweeper/privacy-policy',
    name: 'minesweeper-privacy',
    component: () => import('./pages/apps/minesweeper/MinesweeperPrivacyPage.vue'),
    meta: { titleKey: 'minesweeper.privacy.title', app: 'minesweeper' },
  },
  {
    path: '/:locale/zodiac-compatibility/privacy-policy',
    name: 'zodiac-compatibility-privacy',
    component: () => import('./pages/apps/zodiac-compatibility/ZodiacCompatibilityPrivacyPage.vue'),
    meta: { titleKey: 'zodiacCompatibility.privacy.title', app: 'zodiac-compatibility' },
  },
  {
    path: '/:locale/zodiac-compatibility/disclaimer',
    name: 'zodiac-compatibility-disclaimer',
    component: () =>
      import('./pages/apps/zodiac-compatibility/ZodiacCompatibilityDisclaimerPage.vue'),
    meta: { titleKey: 'zodiacCompatibility.disclaimer.title', app: 'zodiac-compatibility' },
  },
  {
    path: '/:locale/concrete-calculator/privacy-policy',
    name: 'concrete-calculator-privacy',
    component: () => import('./pages/apps/concrete-calculator/ConcreteCalculatorPrivacyPage.vue'),
    meta: { titleKey: 'concreteCalculator.privacy.title', app: 'concrete-calculator' },
  },
  {
    path: '/:locale/landscaping-calculator/privacy-policy',
    name: 'landscaping-calculator-privacy',
    component: () =>
      import('./pages/apps/landscaping-calculator/LandscapingCalculatorPrivacyPage.vue'),
    meta: { titleKey: 'landscapingCalculator.privacy.title', app: 'landscaping-calculator' },
  },
  {
    path: '/:locale/gravel-calculator/privacy-policy',
    name: 'gravel-calculator-privacy',
    component: () => import('./pages/apps/gravel-calculator/GravelCalculatorPrivacyPage.vue'),
    meta: { titleKey: 'gravelCalculator.privacy.title', app: 'gravel-calculator' },
  },
  {
    path: '/:locale/kpop-dance-lessons/privacy-policy',
    name: 'kpop-dance-lessons-privacy',
    component: () => import('./pages/apps/kpop-dance-lessons/KpopDanceLessonsPrivacyPage.vue'),
    meta: { titleKey: 'kpopDanceLessons.privacy.title', app: 'kpop-dance-lessons' },
  },
  {
    path: '/:locale/resistor-color-code/privacy-policy',
    name: 'resistor-color-code-privacy',
    component: () => import('./pages/apps/resistor-color-code/ResistorColorCodePrivacyPage.vue'),
    meta: { titleKey: 'resistorColorCode.privacy.title', app: 'resistor-color-code' },
  },
  {
    path: '/:locale/ohms-law-calculator/privacy-policy',
    name: 'ohms-law-calculator-privacy',
    component: () => import('./pages/apps/ohms-law-calculator/OhmsLawCalculatorPrivacyPage.vue'),
    meta: { titleKey: 'ohmsLawCalculator.privacy.title', app: 'ohms-law-calculator' },
  },
  {
    path: '/:locale/block-brick-calculator/privacy-policy',
    name: 'block-brick-calculator-privacy',
    component: () =>
      import('./pages/apps/block-brick-calculator/BlockBrickCalculatorPrivacyPage.vue'),
    meta: { titleKey: 'blockBrickCalculator.privacy.title', app: 'block-brick-calculator' },
  },
  {
    path: '/:locale/dog-training-cards/privacy-policy',
    name: 'dog-training-cards-privacy',
    component: () => import('./pages/apps/dog-training-cards/DogTrainingCardsPrivacyPage.vue'),
    meta: { titleKey: 'dogTraining.privacy.title', app: 'dog-training-cards' },
  },
  {
    path: '/:locale/cat-training-behavior/privacy-policy',
    name: 'cat-training-behavior-privacy',
    component: () =>
      import('./pages/apps/cat-training-behavior/CatTrainingBehaviorPrivacyPage.vue'),
    meta: { titleKey: 'catTraining.privacy.title', app: 'cat-training-behavior' },
  },
  {
    path: '/:locale/human-tetris/privacy-policy',
    name: 'human-tetris-privacy',
    component: () => import('./pages/apps/human-tetris/HumanTetrisPrivacyPage.vue'),
    meta: { titleKey: 'humanTetris.privacy.title', app: 'human-tetris' },
  },
  {
    path: '/lux-meter/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/lux-meter/privacy-policy`,
  },
  {
    path: '/hair-care-routine/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/hair-care-routine/privacy-policy`,
  },
  {
    path: '/markdown-reader/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/markdown-reader/privacy-policy`,
  },
  {
    path: '/molemap/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/molemap/privacy-policy`,
  },
  {
    path: '/molemap/disclaimer',
    redirect: () => `/${i18n.global.locale.value}/molemap/disclaimer`,
  },
  {
    path: '/concrete-calculator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/concrete-calculator/privacy-policy`,
  },
  {
    path: '/landscaping-calculator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/landscaping-calculator/privacy-policy`,
  },
  {
    path: '/gravel-calculator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/gravel-calculator/privacy-policy`,
  },
  {
    path: '/kpop-dance-lessons/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/kpop-dance-lessons/privacy-policy`,
  },
  {
    path: '/resistor-color-code/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/resistor-color-code/privacy-policy`,
  },
  {
    path: '/ohms-law-calculator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/ohms-law-calculator/privacy-policy`,
  },
  {
    path: '/block-brick-calculator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/block-brick-calculator/privacy-policy`,
  },
  {
    path: '/dog-training-cards/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/dog-training-cards/privacy-policy`,
  },
  {
    path: '/cat-training-behavior/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/cat-training-behavior/privacy-policy`,
  },
  {
    path: '/health-calculator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/health-calculator/privacy-policy`,
  },
  {
    path: '/health-calculator/disclaimer',
    redirect: () => `/${i18n.global.locale.value}/health-calculator/disclaimer`,
  },
  {
    path: '/human-tetris/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/human-tetris/privacy-policy`,
  },
  { path: '/', redirect: () => `/${i18n.global.locale.value}` },
  { path: '/privacy', redirect: () => `/${i18n.global.locale.value}/privacy` },
  { path: '/projects', redirect: () => `/${i18n.global.locale.value}/projects` },
  { path: '/services', redirect: () => `/${i18n.global.locale.value}/services` },
  {
    path: '/kalimba-tuner/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/kalimba-tuner/privacy-policy`,
  },
  {
    path: '/kalimba_tuner/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/kalimba-tuner/privacy-policy`,
  },
  {
    path: '/kalimba_tuner/terms-of-use',
    redirect: () => `/${i18n.global.locale.value}/kalimba-tuner/terms-of-use`,
  },
  {
    path: '/kalimba-tuner/privacy',
    redirect: () => `/${i18n.global.locale.value}/kalimba-tuner/privacy-policy`,
  },
  {
    path: '/kalimba_tuner/privacy',
    redirect: () => `/${i18n.global.locale.value}/kalimba-tuner/privacy-policy`,
  },
  {
    path: '/kalimba_tuner/terms',
    redirect: () => `/${i18n.global.locale.value}/kalimba-tuner/terms-of-use`,
  },
  {
    path: '/kings-corner/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/kings-corner/privacy-policy`,
  },
  {
    path: '/kings-corner/privacy',
    redirect: () => `/${i18n.global.locale.value}/kings-corner/privacy-policy`,
  },
  {
    path: '/harmonium/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/harmonium/privacy-policy`,
  },
  {
    path: '/harmonium/privacy',
    redirect: () => `/${i18n.global.locale.value}/harmonium/privacy-policy`,
  },
  {
    path: '/irish-dance-3d/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/irish-dance-3d/privacy-policy`,
  },
  {
    path: '/oud/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/oud/privacy-policy`,
  },
  {
    path: '/resin-calculator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/resin-calculator/privacy-policy`,
  },
  {
    path: '/japanese-walking/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/japanese-walking/privacy-policy`,
  },
  {
    path: '/tonguedrum/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/tonguedrum/privacy-policy`,
  },
  {
    path: '/tonguedrum/privacy',
    redirect: () => `/${i18n.global.locale.value}/tonguedrum/privacy-policy`,
  },
  {
    path: '/harmonica/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/harmonica/privacy-policy`,
  },
  {
    path: '/harmonica/privacy',
    redirect: () => `/${i18n.global.locale.value}/harmonica/privacy-policy`,
  },
  {
    path: '/ocarina/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/ocarina/privacy-policy`,
  },
  {
    path: '/ocarina/privacy',
    redirect: () => `/${i18n.global.locale.value}/ocarina/privacy-policy`,
  },
  {
    path: '/piano-tuner/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/piano-tuner/privacy-policy`,
  },
  {
    path: '/piano-tuner/privacy',
    redirect: () => `/${i18n.global.locale.value}/piano-tuner/privacy-policy`,
  },
  {
    path: '/baglama/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/baglama/privacy-policy`,
  },
  {
    path: '/baglama/privacy',
    redirect: () => `/${i18n.global.locale.value}/baglama/privacy-policy`,
  },
  {
    path: '/saxophone/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/saxophone/privacy-policy`,
  },
  {
    path: '/saxophone/privacy',
    redirect: () => `/${i18n.global.locale.value}/saxophone/privacy-policy`,
  },
  {
    path: '/trumpet-fingering/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/trumpet-fingering/privacy-policy`,
  },
  {
    path: '/trumpet-fingering/privacy',
    redirect: () => `/${i18n.global.locale.value}/trumpet-fingering/privacy-policy`,
  },
  {
    path: '/medical-terminology/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/medical-terminology/privacy-policy`,
  },
  {
    path: '/medical-terminology/privacy',
    redirect: () => `/${i18n.global.locale.value}/medical-terminology/privacy-policy`,
  },
  {
    path: '/ged-practice-test/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/ged-practice-test/privacy-policy`,
  },
  {
    path: '/ged-practice-test/privacy',
    redirect: () => `/${i18n.global.locale.value}/ged-practice-test/privacy-policy`,
  },
  {
    path: '/ember-swarm/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/ember-swarm/privacy-policy`,
  },
  {
    path: '/boat-lights/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/boat-lights/privacy-policy`,
  },
  {
    path: '/fpv-drone-builder/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/fpv-drone-builder/privacy-policy`,
  },
  {
    path: '/fpv-drone-builder/privacy',
    redirect: () => `/${i18n.global.locale.value}/fpv-drone-builder/privacy-policy`,
  },
  {
    path: '/part107-drone-test/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/part107-drone-test/privacy-policy`,
  },
  {
    path: '/part107-drone-test/privacy',
    redirect: () => `/${i18n.global.locale.value}/part107-drone-test/privacy-policy`,
  },
  {
    path: '/ham-radio-exam/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/ham-radio-exam/privacy-policy`,
  },
  {
    path: '/ham-radio-exam/privacy',
    redirect: () => `/${i18n.global.locale.value}/ham-radio-exam/privacy-policy`,
  },
  {
    path: '/cdl-permit-test/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/cdl-permit-test/privacy-policy`,
  },
  {
    path: '/cdl-permit-test/privacy',
    redirect: () => `/${i18n.global.locale.value}/cdl-permit-test/privacy-policy`,
  },
  {
    path: '/briscola/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/briscola/privacy-policy`,
  },
  {
    path: '/briscola/privacy',
    redirect: () => `/${i18n.global.locale.value}/briscola/privacy-policy`,
  },
  {
    path: '/pinochle/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/pinochle/privacy-policy`,
  },
  {
    path: '/pinochle/privacy',
    redirect: () => `/${i18n.global.locale.value}/pinochle/privacy-policy`,
  },
  {
    path: '/harbor-noir/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/harbor-noir/privacy-policy`,
  },
  {
    path: '/harbor-noir/privacy',
    redirect: () => `/${i18n.global.locale.value}/harbor-noir/privacy-policy`,
  },
  {
    path: '/harbor_noir/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/harbor-noir/privacy-policy`,
  },
  {
    path: '/harbor_noir/privacy',
    redirect: () => `/${i18n.global.locale.value}/harbor-noir/privacy-policy`,
  },
  {
    path: '/harbor_noir/terms-of-use',
    redirect: () => `/${i18n.global.locale.value}/harbor-noir/terms-of-use`,
  },
  {
    path: '/harbor_noir/terms',
    redirect: () => `/${i18n.global.locale.value}/harbor-noir/terms-of-use`,
  },
  {
    path: '/english-idioms/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/english-idioms/privacy-policy`,
  },
  {
    path: '/english-idioms/privacy',
    redirect: () => `/${i18n.global.locale.value}/english-idioms/privacy-policy`,
  },
  {
    path: '/english_idioms/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/english-idioms/privacy-policy`,
  },
  {
    path: '/english_idioms/privacy',
    redirect: () => `/${i18n.global.locale.value}/english-idioms/privacy-policy`,
  },
  {
    path: '/english_idioms/terms-of-use',
    redirect: () => `/${i18n.global.locale.value}/english-idioms/terms-of-use`,
  },
  {
    path: '/english_idioms/terms',
    redirect: () => `/${i18n.global.locale.value}/english-idioms/terms-of-use`,
  },
  {
    path: '/spectrum-analyzer/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/spectrum-analyzer/privacy-policy`,
  },
  {
    path: '/spectrum-analyzer/privacy',
    redirect: () => `/${i18n.global.locale.value}/spectrum-analyzer/privacy-policy`,
  },
  {
    path: '/spectrum_analyzer/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/spectrum-analyzer/privacy-policy`,
  },
  {
    path: '/spectrum_analyzer/privacy',
    redirect: () => `/${i18n.global.locale.value}/spectrum-analyzer/privacy-policy`,
  },
  {
    path: '/spectrum_analyzer/terms-of-use',
    redirect: () => `/${i18n.global.locale.value}/spectrum-analyzer/terms-of-use`,
  },
  {
    path: '/spectrum_analyzer/terms',
    redirect: () => `/${i18n.global.locale.value}/spectrum-analyzer/terms-of-use`,
  },
  {
    path: '/metal-detector/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/metal-detector/privacy-policy`,
  },
  {
    path: '/metal-detector/privacy',
    redirect: () => `/${i18n.global.locale.value}/metal-detector/privacy-policy`,
  },
  {
    path: '/pyramid-cube-solver/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/pyramid-cube-solver/privacy-policy`,
  },
  {
    path: '/pyramid-cube-solver/privacy',
    redirect: () => `/${i18n.global.locale.value}/pyramid-cube-solver/privacy-policy`,
  },
  {
    path: '/birthdate-hub/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/birthdate-hub/privacy-policy`,
  },
  {
    path: '/birthdate-hub/privacy',
    redirect: () => `/${i18n.global.locale.value}/birthdate-hub/privacy-policy`,
  },
  {
    path: '/denglisch/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/denglisch/privacy-policy`,
  },
  {
    path: '/denglisch/privacy',
    redirect: () => `/${i18n.global.locale.value}/denglisch/privacy-policy`,
  },
  {
    path: '/charging-speed/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/charging-speed/privacy-policy`,
  },
  {
    path: '/charging-speed/privacy',
    redirect: () => `/${i18n.global.locale.value}/charging-speed/privacy-policy`,
  },
  {
    path: '/survival-guide/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/survival-guide/privacy-policy`,
  },
  {
    path: '/survival-guide/privacy',
    redirect: () => `/${i18n.global.locale.value}/survival-guide/privacy-policy`,
  },
  {
    path: '/survival_guide/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/survival-guide/privacy-policy`,
  },
  {
    path: '/survival_guide/terms-of-use',
    redirect: () => `/${i18n.global.locale.value}/survival-guide/terms-of-use`,
  },
  {
    path: '/survival_guide/privacy',
    redirect: () => `/${i18n.global.locale.value}/survival-guide/privacy-policy`,
  },
  {
    path: '/survival_guide/terms',
    redirect: () => `/${i18n.global.locale.value}/survival-guide/terms-of-use`,
  },
  {
    path: '/crochet-row-counter/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/crochet-row-counter/privacy-policy`,
  },
  {
    path: '/crochet-row-counter/privacy',
    redirect: () => `/${i18n.global.locale.value}/crochet-row-counter/privacy-policy`,
  },
  {
    path: '/crochet_row_counter/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/crochet-row-counter/privacy-policy`,
  },
  {
    path: '/crochet_row_counter/terms-of-use',
    redirect: () => `/${i18n.global.locale.value}/crochet-row-counter/terms-of-use`,
  },
  {
    path: '/crochet_row_counter/privacy',
    redirect: () => `/${i18n.global.locale.value}/crochet-row-counter/privacy-policy`,
  },
  {
    path: '/crochet_row_counter/terms',
    redirect: () => `/${i18n.global.locale.value}/crochet-row-counter/terms-of-use`,
  },
  {
    path: '/row-counter/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/crochet-row-counter/privacy-policy`,
  },
  {
    path: '/row-counter/terms-of-use',
    redirect: () => `/${i18n.global.locale.value}/crochet-row-counter/terms-of-use`,
  },
  {
    path: '/row-counter/privacy',
    redirect: () => `/${i18n.global.locale.value}/crochet-row-counter/privacy-policy`,
  },
  {
    path: '/row-counter/terms',
    redirect: () => `/${i18n.global.locale.value}/crochet-row-counter/terms-of-use`,
  },
  {
    path: '/vocal-range-test/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/vocal-range-test/privacy-policy`,
  },
  {
    path: '/vocal-range-test/privacy',
    redirect: () => `/${i18n.global.locale.value}/vocal-range-test/privacy-policy`,
  },
  {
    path: '/vocal_range_test/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/vocal-range-test/privacy-policy`,
  },
  {
    path: '/vocal_range_test/terms-of-use',
    redirect: () => `/${i18n.global.locale.value}/vocal-range-test/terms-of-use`,
  },
  {
    path: '/vocal_range_test/privacy',
    redirect: () => `/${i18n.global.locale.value}/vocal-range-test/privacy-policy`,
  },
  {
    path: '/vocal_range_test/terms',
    redirect: () => `/${i18n.global.locale.value}/vocal-range-test/terms-of-use`,
  },
  {
    path: '/recorder-fingering/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/recorder-fingering/privacy-policy`,
  },
  {
    path: '/recorder-fingering/privacy',
    redirect: () => `/${i18n.global.locale.value}/recorder-fingering/privacy-policy`,
  },
  {
    path: '/recorder_fingering/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/recorder-fingering/privacy-policy`,
  },
  {
    path: '/recorder_fingering/terms-of-use',
    redirect: () => `/${i18n.global.locale.value}/recorder-fingering/terms-of-use`,
  },
  {
    path: '/recorder_fingering/privacy',
    redirect: () => `/${i18n.global.locale.value}/recorder-fingering/privacy-policy`,
  },
  {
    path: '/recorder_fingering/terms',
    redirect: () => `/${i18n.global.locale.value}/recorder-fingering/terms-of-use`,
  },
  {
    path: '/cube-solver-3d/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/cube-solver-3d/privacy-policy`,
  },
  {
    path: '/cube_solver_3d/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/cube-solver-3d/privacy-policy`,
  },
  {
    path: '/cube_solver_3d/terms-of-use',
    redirect: () => `/${i18n.global.locale.value}/cube-solver-3d/terms-of-use`,
  },
  {
    path: '/cube-solver-3d/privacy',
    redirect: () => `/${i18n.global.locale.value}/cube-solver-3d/privacy-policy`,
  },
  {
    path: '/cube_solver_3d/privacy',
    redirect: () => `/${i18n.global.locale.value}/cube-solver-3d/privacy-policy`,
  },
  {
    path: '/cube_solver_3d/terms',
    redirect: () => `/${i18n.global.locale.value}/cube-solver-3d/terms-of-use`,
  },
  {
    path: '/kpop-dance-3d/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/kpop-dance-3d/privacy-policy`,
  },
  {
    path: '/ballet-beginners/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/ballet-beginners/privacy-policy`,
  },
  {
    path: '/line-dance/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/line-dance/privacy-policy`,
  },
  {
    path: '/tile-calculator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/tile-calculator/privacy-policy`,
  },
  {
    path: '/mexican-train/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/mexican-train/privacy-policy`,
  },
  {
    path: '/bluetooth-finder/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/bluetooth-finder/privacy-policy`,
  },
  {
    path: '/chicken-egg-tracker/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/chicken-egg-tracker/privacy-policy`,
  },
  {
    path: '/pickleball-scorekeeper/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/pickleball-scorekeeper/privacy-policy`,
  },
  {
    path: '/cat-jam/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/cat-jam/privacy-policy`,
  },
  {
    path: '/rabbit-care/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/rabbit-care/privacy-policy`,
  },
  {
    path: '/guitar-tuner/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/guitar-tuner/privacy-policy`,
  },
  {
    path: '/kpop-piano/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/kpop-piano/privacy-policy`,
  },
  {
    path: '/lofi-generator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/lofi-generator/privacy-policy`,
  },
  {
    path: '/biblia-almeida/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/biblia-almeida/privacy-policy`,
  },
  {
    path: '/biblia-reina-valera/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/biblia-reina-valera/privacy-policy`,
  },
  {
    path: '/learn-excel-offline/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/learn-excel-offline/privacy-policy`,
  },
  {
    path: '/cat-training-care/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/cat-training-care/privacy-policy`,
  },
  { path: '/tools', redirect: () => `/${i18n.global.locale.value}/tools` },
  {
    path: '/qr-code-to-phone/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/qr-code-to-phone/privacy-policy`,
  },
  {
    path: '/braille-alphabet/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/braille-alphabet/privacy-policy`,
  },
  {
    path: '/morse-code/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/morse-code/privacy-policy`,
  },
  {
    path: '/pool-chemistry/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/pool-chemistry/privacy-policy`,
  },
  {
    path: '/five-tibetan-rites/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/five-tibetan-rites/privacy-policy`,
  },
  {
    path: '/financial-calculators/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/financial-calculators/privacy-policy`,
  },
  {
    path: '/hvac-calculator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/hvac-calculator/privacy-policy`,
  },
  {
    path: '/slavic-mythology/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/slavic-mythology/privacy-policy`,
  },
  {
    path: '/angel-numbers/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/angel-numbers/privacy-policy`,
  },
  {
    path: '/antysurzhyk/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/antysurzhyk/privacy-policy`,
  },
  {
    path: '/parrot-training/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/parrot-training/privacy-policy`,
  },
  {
    path: '/wire-size-calc/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/wire-size-calc/privacy-policy`,
  },
  {
    path: '/tire-size-calculator/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/tire-size-calculator/privacy-policy`,
  },
  {
    path: '/truck-fault-codes/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/truck-fault-codes/privacy-policy`,
  },
  {
    path: '/runes/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/runes/privacy-policy`,
  },
  {
    path: '/taro/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/taro/privacy-policy`,
  },
  {
    path: '/starguide/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/starguide/privacy-policy`,
  },
  {
    path: '/senso/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/senso/privacy-policy`,
  },
  {
    path: '/movogra/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/movogra/privacy-policy`,
  },
  {
    path: '/ytaudit/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/ytaudit/privacy-policy`,
  },
  {
    path: '/proverb/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/proverb/privacy-policy`,
  },
  {
    path: '/alias/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/alias/privacy-policy`,
  },
  {
    path: '/auto-obd2/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/auto-obd2/privacy-policy`,
  },
  {
    path: '/sudokulens/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/sudokulens/privacy-policy`,
  },
  {
    path: '/hueroom/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/hueroom/privacy-policy`,
  },
  {
    path: '/chromatic/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/chromatic/privacy-policy`,
  },
  {
    path: '/minesweeper/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/minesweeper/privacy-policy`,
  },
  {
    path: '/zodiac-compatibility/privacy-policy',
    redirect: () => `/${i18n.global.locale.value}/zodiac-compatibility/privacy-policy`,
  },
  {
    path: '/zodiac-compatibility/disclaimer',
    redirect: () => `/${i18n.global.locale.value}/zodiac-compatibility/disclaimer`,
  },
]

// Terms of Use for every app and watch face, generated from src/data/termsRoutes.js:
// /:locale/<slug>/terms-of-use (universal text, AppTermsPage.vue), plus redirects from the old
// /<slug>/terms, /<slug>/offer and /terms/<slug> URLs (with and without the locale).
for (const slug of termsSlugs()) {
  routes.push({
    path: `/:locale/${termsPath(slug)}`,
    component: () => import('./pages/AppTermsPage.vue'),
    meta: { titleKey: 'appTerms.title', app: slug, terms: true },
  })
  for (const alias of termsAliasPaths(slug)) {
    routes.push({
      path: `/:locale/${alias}`,
      redirect: (to) => `/${to.params.locale}/${termsPath(slug)}`,
    })
  }
  for (const seg of [termsPath(slug), ...termsAliasPaths(slug)]) {
    routes.push({
      path: `/${seg}`,
      redirect: () => `/${i18n.global.locale.value}/${termsPath(slug)}`,
    })
  }
}

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Back / forward returns to the card the visitor left from.
    if (savedPosition) return { ...savedPosition, behavior: 'instant' }
    // Switching the language keeps the place on the page.
    if (to.matched[0] === from.matched[0] && to.params.locale !== from.params.locale) return false
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'instant' }
  },
})

router.beforeEach((to) => {
  const locale = to.params.locale
  if (locale && LOCALES.includes(locale) && i18n.global.locale.value !== locale) {
    i18n.global.locale.value = locale
    localStorage.setItem('locale', locale)
  }
  if (to.params.locale && !LOCALES.includes(to.params.locale)) {
    return `/${i18n.global.locale.value}`
  }
})

router.afterEach((to) => {
  const titleKey = to.meta.titleKey
  if (titleKey) {
    document.title = `${i18n.global.t(titleKey)} — ${SITE_NAME}`
  } else {
    document.title = SITE_NAME
  }

  // Update html lang attribute to match current locale
  document.documentElement.lang = i18n.global.locale.value

  // Update canonical URL to match current page
  const canonical = document.getElementById('canonical')
  if (canonical) {
    canonical.href = `https://zorya-tech-studio.github.io${to.path}`
  }

  const description = document.querySelector('meta[name="description"]')
  if (description) {
    description.content = to.meta.descriptionKey
      ? i18n.global.t(to.meta.descriptionKey)
      : DEFAULT_DESCRIPTION
  }
})

export default router
