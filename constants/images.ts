/**
 * Centralized image & icon imports.
 * All app assets are imported here and exported as named objects.
 *
 * Usage:
 *   import { graphics, icons } from '@/constants/images';
 *   <Image source={graphics.poolPalLogo} />
 *   <Image source={icons.bell} />
 */

import type { ImageSourcePropType } from 'react-native';

// ─── Graphics ────────────────────────────────────────────────────────────────
import checklistSuccess from '../assets/graphics/checklist_success.webp';
import completionRing from '../assets/graphics/completion_ring.webp';
import emptyStatePool from '../assets/graphics/empty_state_pool.webp';
import poolCardWave from '../assets/graphics/pool_card_wave.webp';
import poolPalLogo from '../assets/graphics/pool_pal_logo.png';
import poolPalLogoDarkBg from '../assets/graphics/pool_pal_logo_dark_bg.webp';
import poolPalLogoLightBg from '../assets/graphics/pool_pal_logo_light_bg.webp';
import testKitCardGraphic from '../assets/graphics/test_kit_card_graphic.webp';
import weeklyReminderIcon from '../assets/graphics/PoolTonic-Set-Reminder-removebg-preview.webp';
import poolTonicLogoFullLight from '../assets/pooltonic-ui/pooltonic-logo-full-light.webp';
import askPoolTonicMark from '../assets/graphics/ask/pooltonic-mark.webp';
import poolTonicButtonGradient from '../assets/welcome/pooltonic_button_gradient.webp';
import poolTonicFeatureEnjoy from '../assets/welcome/pooltonic_feature_enjoy.webp';
import poolTonicFeatureFix from '../assets/welcome/pooltonic_feature_fix.webp';
import poolTonicFeatureTest from '../assets/welcome/pooltonic_feature_test.webp';
import poolTonicGradient from '../assets/welcome/pooltonic_gradient.webp';
import poolTonicWelcomeBackground from '../assets/welcome/pooltonic_home_image.webp';
import poolTonicLogo from '../assets/welcome/pooltonic_logo.webp';
import poolTonicRemedy from '../assets/welcome/pooltonic_pool_remedy.webp';
import poolTonicStars from '../assets/welcome/pooltonic_stars.webp';
import poolTonicTrustShield from '../assets/welcome/pooltonic_trust_shield.webp';
import poolTonicWave from '../assets/welcome/pooltonic_wave.webp';

// ─── Chemistry icons ─────────────────────────────────────────────────────────
import chemistryBromine from '../assets/chemistry-icons/bromine.webp';
import chemistryCalciumHardness from '../assets/chemistry-icons/calcium-hardness.webp';
import chemistryCombinedChlorine from '../assets/chemistry-icons/combined-chlorine.webp';
import chemistryCopper from '../assets/chemistry-icons/copper.webp';
import chemistryCyanuricAcid from '../assets/chemistry-icons/cyanuric-acid.webp';
import chemistryFreeChlorine from '../assets/chemistry-icons/free-chlorine.webp';
import chemistryIron from '../assets/chemistry-icons/iron.webp';
import chemistryPh from '../assets/chemistry-icons/ph.webp';
import chemistryPhosphates from '../assets/chemistry-icons/phosphates.webp';
import chemistrySalt from '../assets/chemistry-icons/salt.webp';
import chemistryTds from '../assets/chemistry-icons/tds.webp';
import chemistryTotalAlkalinity from '../assets/chemistry-icons/total-alkalinity.webp';
import chemistryTotalChlorine from '../assets/chemistry-icons/total-chlorine.webp';
import chemistryTotalHardness from '../assets/chemistry-icons/total-hardness.webp';

// ─── Icons (1x) ──────────────────────────────────────────────────────────────

import iconAiChat from '../assets/icons_1x/ai_chat.webp';
import iconArrowRight from '../assets/icons_1x/arrow_right.webp';
import iconBackArrow from '../assets/icons_1x/back_arrow.webp';
import iconBell from '../assets/icons_1x/bell.webp';
import iconCalendar from '../assets/icons_1x/calendar.webp';
import iconCamera from '../assets/icons_1x/camera.webp';
import iconCheckboxChecked from '../assets/icons_1x/checkbox_checked.webp';
import iconChecklist from '../assets/icons_1x/checklist.webp';
import iconCheckmark from '../assets/icons_1x/checkmark.webp';
import iconCircleCheck from '../assets/icons_1x/circle_check.webp';
import iconDashboard from '../assets/icons_1x/dashboard.webp';
import iconFilter from '../assets/icons_1x/filter.webp';
import iconLearn from '../assets/icons_1x/learn.webp';
import iconLock from '../assets/icons_1x/lock.webp';
import iconPool from '../assets/icons_1x/pool.png';
import iconProfile from '../assets/icons_1x/profile.webp';
import iconPump from '../assets/icons_1x/pump.webp';
import iconRadioEmpty from '../assets/icons_1x/radio_empty.webp';
import iconRadioSelected from '../assets/icons_1x/radio_selected.webp';
import iconReadings from '../assets/icons_1x/readings.webp';
import iconSalt from '../assets/icons_1x/salt.webp';
import iconTestStrip from '../assets/icons_1x/test_strip.webp';
import iconUpload from '../assets/icons_1x/upload.webp';
import iconWarning from '../assets/icons_1x/warning.webp';
import iconWaterDrop from '../assets/icons_1x/water_drop.webp';
import selectedCheckBadge from '../assets/poolbasicsimages/poolwise_remaining_ui_assets_pngs/selected_check_badge.webp';
import unselectedRadioIndicator from '../assets/poolbasicsimages/poolwise_remaining_ui_assets_pngs/unselected_radio_indicator.webp';
import aquachek7in1 from '../assets/test-strips/aquacheck/aquachek-7-in-1.webp';
import blissPoolStrips from '../assets/test-strips/Bliss Pool/BlissPool.webp';
import cloroxPoolSpa from '../assets/test-strips/clorox/CloroxPoolSpa-Test_strips.webp';
import easyTest9in1 from '../assets/test-strips/EasyTest 9 in 1/easytest-9in1.webp';
import hth6Way from '../assets/test-strips/Hth/hth-6-way-strips.webp';
import jnwHotTubSpa from '../assets/test-strips/JNW Hot Tub & Spa/jnw-hot-tub-spa-6-in-1.webp';
import jnwPoolAndSpa from '../assets/test-strips/jnw/jnwPoolandSpa-7-in-1.webp';
import kimbistStrips from '../assets/test-strips/kimbist/kimbist.webp';
import runboStrips from '../assets/test-strips/Runbo/runbo.webp';

// ─── Pool Basics — Pool Type (keyed to DB enum values) ───────────────────────
import poolEnvCovered from '../assets/pool-basics-v2/pooltonic-covered-pool.webp';
import poolTypeUnknown from '../assets/pool-basics-v2/pooltonic-idontknow.webp';
import poolEnvIndoor from '../assets/pool-basics-v2/pooltonic-indoor-pool.webp';
import poolEnvOutdoor from '../assets/pool-basics-v2/pooltonic-outdoor.webp';
import poolEnvScreened from '../assets/pool-basics-v2/pooltonic-screened-pool.webp';
import poolTypeBromine from '../assets/poolbasicsimages/poolbasics/Bromine.webp';
import poolTypeChlorine from '../assets/poolbasicsimages/poolbasics/Chlorine.webp';
import poolTypeSaltwater from '../assets/poolbasicsimages/poolbasics/Saltwater.webp';

// ─── Pool Basics — Screened ───────────────────────────────────────────────────
import poolScreenedYes from '../assets/poolbasicsimages/poolbasics/Screened.webp';
import poolScreenedNo from '../assets/poolbasicsimages/poolbasics/Unscreened.webp';

// ─── Pool Basics — Use ────────────────────────────────────────────────────────
import poolUseFamily from '../assets/poolbasicsimages/poolbasics/Family.webp';
import poolUseShortTermRental from '../assets/poolbasicsimages/poolbasics/ShortTermRental.webp';
import poolUseVacationHome from '../assets/poolbasicsimages/poolbasics/VacationHome.webp';

// ─── Pool Basics — Hot Tub / Spa ──────────────────────────────────────────────
import poolSpaAttached from '../assets/poolbasicsimages/poolbasics/attached_spa.webp';
import poolSpaDetached from '../assets/poolbasicsimages/poolbasics/detatched_spa.webp';
import poolHotTubYes from '../assets/poolbasicsimages/poolbasics/hottub.webp';
import poolHotTubNo from '../assets/poolbasicsimages/poolbasics/no.webp';

// ─── Pool Condition (keyed to DB enum values) ──────────────────────────────────
import poolConditionCrystalClear from '../assets/pool-condition-images/aa.webp';
import poolConditionALittleCloudy from '../assets/pool-condition-images/bb.webp';
import poolConditionGreen from '../assets/pool-condition-images/cc.webp';
import poolConditionVeryGreenOrDark from '../assets/pool-condition-images/dd.webp';
import poolConditionNotSure from '../assets/pool-condition-images/ee.webp';

// ─── Equipment Basics — Filter & Pump examples (keyed to DB enum values) ─────
import filterCartridge from '../assets/equipment-basic-images/filter_cartridge.webp';
import filterDe from '../assets/equipment-basic-images/filter_de.webp';
import filterSand from '../assets/equipment-basic-images/filter_sand.webp';
import equipmentChoiceCartridge from '../assets/equipment-basic-images/pooltonic-cartridge_filter.webp';
import equipmentChoiceDe from '../assets/equipment-basic-images/pooltonic-de_filter.webp';
import equipmentChoiceDual from '../assets/equipment-basic-images/pooltonic-dual_speed_pump.webp';
import equipmentChoiceSand from '../assets/equipment-basic-images/pooltonic-sand_filter.webp';
import equipmentChoiceSingle from '../assets/equipment-basic-images/pooltonic-single_speed_pump.webp';
import equipmentChoiceVariable from '../assets/equipment-basic-images/pooltonic-variable_speed_pump.webp';
import pumpDualSpeed from '../assets/equipment-basic-images/pump_dual_speed.webp';
import pumpSingleSpeed from '../assets/equipment-basic-images/pump_single_speed.webp';
import pumpVariableSpeed from '../assets/equipment-basic-images/pump_variable_speed.webp';

// ─── Pool Surface Type (keyed to DB enum values) ─────────────────────────────
import surfaceCopper from '../assets/pool-surface-images/Additional_Pool_Surfaces/copper.webp';
import surfaceOtherCustom from '../assets/pool-surface-images/Additional_Pool_Surfaces/other_custom_surface.webp';
import surfacePaintedConcrete from '../assets/pool-surface-images/Additional_Pool_Surfaces/painted_concrete.webp';
import surfaceQuartz from '../assets/pool-surface-images/Additional_Pool_Surfaces/quartz.webp';
import surfaceReinforcedPvcMembrane from '../assets/pool-surface-images/Additional_Pool_Surfaces/reinforced_pvc_membrane.webp';
import surfaceSmoothStoneGlassBead from '../assets/pool-surface-images/Additional_Pool_Surfaces/smooth_stone_glass_bead.webp';
import surfaceStainlessSteel from '../assets/pool-surface-images/Additional_Pool_Surfaces/stainless_steel.webp';
import surfaceVinylLiner from '../assets/pool-surface-images/Additional_Pool_Surfaces/vinyl_liner.webp';
import surfaceFiberglass from '../assets/pool-surface-images/fiberglass.webp';
import surfacePebble from '../assets/pool-surface-images/pebble.webp';
import surfacePlaster from '../assets/pool-surface-images/plaster.webp';
import surfaceNotSure from '../assets/pool-surface-images/pool_surface_not_sure_icon.webp';
import surfaceTile from '../assets/pool-surface-images/tile.webp';
import surfaceVinyl from '../assets/pool-surface-images/vinyl.webp';

// ─── Cleaning Setup (keyed to CleaningType values) ────────────────────────────
import cleaningManualVacuum from '../assets/cleaning-setup-images/manual-vaccum1.webp';
import cleaningNoVacuum from '../assets/cleaning-setup-images/no-vaccum1.webp';
import cleaningNotSure from '../assets/cleaning-setup-images/pool_surface_not_sure_icon.webp';
import cleaningPressureSide from '../assets/cleaning-setup-images/pressure-side-cleaner1.webp';
import cleaningRobotic from '../assets/cleaning-setup-images/robotic-cleaner1.webp';
import cleaningSuctionSide from '../assets/cleaning-setup-images/suction-side-cleaner1.webp';

// ─── Test Readings (keyed to TestReadingsMethod values) ───────────────────────
import testReadingsNoneIcon from '../assets/pool-reading-images/no_results_calendar.webp';
import testReadingsBackyardPhoto from '../assets/pool-reading-images/pool-backyard.webp';
import reminderShield from '../assets/pool-reading-images/reminder_shield.webp';
import testReadingsResultsIcon from '../assets/pool-reading-images/test_results_flask.webp';
import testReadingsPhotoIcon from '../assets/pool-reading-images/test_strip_photo_camera.webp';
import testReadingsStripPhoto from '../assets/pool-reading-images/test_strips.webp';
import poolTonicShapeCircle from '../assets/pooltonic-ui/pooltonic-circle.webp';
import poolTonicHelp from '../assets/pooltonic-ui/pooltonic-help.webp';
import poolTonicShapeKidney from '../assets/pooltonic-ui/pooltonic-kidney.webp';
import poolTonicMeasurementsKnown from '../assets/pooltonic-ui/pooltonic-measurements-known.webp';
import poolTonicShapeOval from '../assets/pooltonic-ui/pooltonic-oval.webp';
import poolTonicShapeRectangle from '../assets/pooltonic-ui/pooltonic-rectangle.webp';
import poolTonicTipsIcon from '../assets/pooltonic-ui/pooltonic-tips-icon.webp';

// ─── Choose Test Method ───────────────────────────────────────────────────────
import chooseTestMethodFlask from '../assets/pool-reading-images-new/flask.webp';
import chooseTestMethodSettings from '../assets/pool-reading-images-new/settings.webp';
import poolTonicCheckInfo from '../assets/pooltonic-ui/pooltonic-info-i-icon.webp';
import poolTonicCheckVisibleProblem from '../assets/pooltonic-ui/pooltonic-solve-visible-pool-problems.webp';
import poolTonicCheckResults from '../assets/pooltonic-ui/pooltonic-test-results.webp';
import poolTonicCheckStrip from '../assets/pooltonic-ui/pooltonic-test-strip.webp';

// ─── Onboarding completion ───────────────────────────────────────────────────
import onboardingCompleteBackground from '../assets/onboardin-screen-images/screen_07_equipment_basics.webp';
import onboardingCatchProblems from '../assets/onboardin-screen-images/Pooltonic-catch-problems.webp';
import onboardingKeepWaterSafe from '../assets/onboardin-screen-images/pooltonic-keep-water-safe.webp';
import onboardingKnowWhatToDo from '../assets/onboardin-screen-images/PoolTonic-know-what-to-do.webp';
import onboardingWeeklyCare from '../assets/onboardin-screen-images/pooltonic-pool-care-each-week.webp';
import onboardingRightProducts from '../assets/onboardin-screen-images/pooltonic-use-right-products.webp';
// import poolProfileCalculator from '../assets/onboardin-screen-images/pool-profile-calculator.webp';
// import poolProfilePhoto from '../assets/onboardin-screen-images/pool-profile-photo.webp';
// import poolProfileStar from '../assets/onboardin-screen-images/pool-profile-star.webp';
// import poolProfileTestTube from '../assets/onboardin-screen-images/pool-profile-test-tube.webp';
// import poolProfileWaterDrop from '../assets/onboardin-screen-images/pool-profile-water-drop.webp';

// ─── Dashboard ────────────────────────────────────────────────────────────────
import dashboardAskPoolwiseIcon from '../assets/dashboard-images/ask_poolwise_chat_icon.webp';
import dashboardChecklistIcon from '../assets/dashboard-images/checklist_clipboard_icon_active.webp';
import dashboardChevronRight from '../assets/dashboard-images/chevron_right.webp';
import dashboardGreenCheckIcon from '../assets/dashboard-images/green_check_icon.webp';
import dashboardHelloEmoji from '../assets/dashboard-images/hello_emoji.webp';
import dashboardReadingsIcon from '../assets/dashboard-images/latest_readings_flask_icon.webp';
import dashboardLearnIcon from '../assets/dashboard-images/learn_play_icon.webp';
import navLearnActive from '../assets/dashboard-images/nav_learn_book_icon_active.webp';
import navLearnInactive from '../assets/dashboard-images/nav_learn_book_icon_inactive.webp';
import dashboardNextStepIcon from '../assets/dashboard-images/next_step_flag_icon.webp';
import dashboardNotificationBell from '../assets/dashboard-images/notification_bell_with_dot.webp';
import dashboardPoolIllustration from '../assets/dashboard-images/pool_summary_illustration.webp';
import poolTonicAskPoolTonic from '../assets/dashboard-images/pooltonic_ask_pooltonic.webp';
import poolTonicLearn from '../assets/dashboard-images/pooltonic_learn.webp';
import poolTonicSolveProblems from '../assets/dashboard-images/pooltonic_solve_problems.webp';
import dashboardProfileIcon from '../assets/dashboard-images/profile_person_icon.webp';
import dashboardStarBadge from '../assets/dashboard-images/recommended_star_badge.webp';
import dashboardSmallInfoIcon from '../assets/dashboard-images/small_info_icon.webp';
import dashboardTestingKitGraphic from '../assets/dashboard-images/testing_kit_recommendation_graphic.webp';
import dashboardUploadPhotoIcon from '../assets/dashboard-images/upload_pool_photo_camera_icon_2.webp';
import poolTonicNavChecklistSelected from '../assets/pooltonic-ui/pooltonic-checklist-selected.webp';
import poolTonicNavChecklist from '../assets/pooltonic-ui/pooltonic-checklist.webp';
import poolTonicNavHomeSelected from '../assets/pooltonic-ui/pooltonic-home-selected.webp';
import poolTonicNavHome from '../assets/pooltonic-ui/pooltonic-home.webp';
import poolTonicNotificationBellUnread from '../assets/pooltonic-ui/pooltonic-notification-bell-update.webp';
import poolTonicNotificationBell from '../assets/pooltonic-ui/pooltonic-notification-bell.webp';
import poolTonicNavPoolSelected from '../assets/pooltonic-ui/pooltonic-pool-selected.webp';
import poolTonicNavPool from '../assets/pooltonic-ui/pooltonic-pool.webp';
import poolTonicNavReadingsSelected from '../assets/pooltonic-ui/pooltonic-readings-selected.webp';
import poolTonicNavReadings from '../assets/pooltonic-ui/pooltonic-readings.webp';
import poolTonicNavShopSelected from '../assets/pooltonic-ui/pooltonic-shop-selected.webp';
import poolTonicNavShop from '../assets/pooltonic-ui/pooltonic-shop.webp';
import poolTonicUserIcon from '../assets/pooltonic-ui/pooltonic-user-icon.webp';

// ─── Pool tab review screens ─────────────────────────────────────────────────
import poolBasicsHero from '../assets/pool-tab/pool-tab-pool-basic-screen-bg.webp';

// ─── Shop product photos (file name = product name without "/") ──────────────
// "&", "+" and "%" are written as "_" in file names: Expo's dev server reads
// asset paths from a query string, where those characters break the lookup.
import productImage001 from '../assets/Product Images/162-Piece 7-Way PoolSpa Test Strips.webp';
import productImage002 from '../assets/Product Images/17-inch Nylon Pool Wall Brush.webp';
import productImage003 from '../assets/Product Images/18-inch Curved-End Pool Brush (greenblack).webp';
import productImage004 from '../assets/Product Images/AIPER EcoSurfer S2 Solar Surface Skimmer.webp';
import productImage005 from '../assets/Product Images/Aqua Joe Pool _ Spa Salt, 40 lb.webp';
import productImage006 from '../assets/Product Images/AquaChek Salt White Test Strip Titrators, 10 ct.webp';
import productImage007 from '../assets/Product Images/AquaChek Silver 7-Way Test Strips (100).webp';
import productImage008 from '../assets/Product Images/AquaChek Yellow 4-Way Test Strips (50).webp';
import productImage009 from '../assets/Product Images/AquaDoc Phosphate Remover, 32 oz.webp';
import productImage010 from '../assets/Product Images/AQUASALT Pool _ Spa Salt, 40 lb.webp';
import productImage011 from '../assets/Product Images/ARM _ Hammer Clear Balance pH Maintenance Tabs (24).webp';
import productImage012 from '../assets/Product Images/Betta SE Plus Dual-Charging Solar Surface Skimmer.webp';
import productImage013 from '../assets/Product Images/Betta SE Solar Robotic Surface Skimmer.webp';
import productImage014 from '../assets/Product Images/BioGuard Chem Out ChlorineBromine Neutralizer, 2 lb.webp';
import productImage015 from '../assets/Product Images/Clorox Pool_Spa Algaecide and Clarifier (128 oz).webp';
import productImage016 from '../assets/Product Images/Clorox Pool_Spa Alkalinity Increaser, 5 lb.webp';
import productImage017 from '../assets/Product Images/Clorox Pool_Spa Calcium Hardness Increaser, 4 lb.webp';
import productImage018 from '../assets/Product Images/Clorox Pool_Spa Chlorine Stabilizer (4 lb).webp';
import productImage019 from '../assets/Product Images/Clorox Pool_Spa ClearPHOS, 1 quart.webp';
import productImage020 from '../assets/Product Images/Clorox Pool_Spa Crazy Clarifier (128 oz).webp';
import productImage021 from '../assets/Product Images/Clorox Pool_Spa My Pool Care Assistant Test Strips (50).webp';
import productImage022 from '../assets/Product Images/Clorox Pool_Spa pH Down, 5 lb.webp';
import productImage023 from '../assets/Product Images/Clorox Pool_Spa pH Up (4 lb).webp';
import productImage024 from '../assets/Product Images/Clorox Pool_Spa Scale, Metal _ Stain Control, 32 oz.webp';
import productImage025 from '../assets/Product Images/Clorox Pool_Spa Shock Clear (6 pack).webp';
import productImage026 from '../assets/Product Images/Clorox Pool_Spa Shock XTRABLUE Plus (12 pack).webp';
import productImage027 from '../assets/Product Images/Clorox Pool_Spa Shock XTRABLUE Plus (6 pack).webp';
import productImage028 from '../assets/Product Images/Clorox Pool_Spa Sink to Clear Flocculant (1 qt).webp';
import productImage029 from '../assets/Product Images/Clorox Pool_Spa Spa Bromine Tablets, 1.5 lb.webp';
import productImage030 from '../assets/Product Images/Clorox Pool_Spa Super Water Clarifier (1 qt).webp';
import productImage031 from '../assets/Product Images/Clorox Pool_Spa Swimming Pool Algaecide and Clarifier.webp';
import productImage032 from '../assets/Product Images/Clorox Pool_Spa XTRABLUE 3-inch Chlorinating Tablets (25 lb).webp';
import productImage033 from '../assets/Product Images/Clorox Pool_Spa XTRABLUE 3-inch Chlorinating Tablets (35 lb).webp';
import productImage034 from '../assets/Product Images/Clorox Pool_Spa XTRABLUE 3-inch Chlorinating Tabs (5 lb).webp';
import productImage035 from '../assets/Product Images/Coopache Skimmer Socks (30 pack).webp';
import productImage036 from '../assets/Product Images/CuLator Metal Eliminator PowerPak 1.0.webp';
import productImage037 from '../assets/Product Images/Dolphin Nautilus CC Plus (standard).webp';
import productImage038 from '../assets/Product Images/Dolphin Nautilus CC Robotic Pool Cleaner.webp';
import productImage039 from '../assets/Product Images/EASYTEST 7-Way Pool Test Strips (150).webp';
import productImage040 from '../assets/Product Images/ENHULK PC15 Wide-Head Rechargeable Pool Vacuum.webp';
import productImage041 from '../assets/Product Images/Floating Turtle Easy-Read Pool Thermometer.webp';
import productImage042 from '../assets/Product Images/GLB Super Blue Clarifier (64 oz).webp';
import productImage043 from '../assets/Product Images/Hofun 5-in-1 Salt, pH, TDS, EC and Temperature Meter.webp';
import productImage044 from '../assets/Product Images/HTH 1-inch Chlorine Tabs with Clarifier (1.5 lb).webp';
import productImage045 from '../assets/Product Images/HTH 3-inch Chlorine Tabs Advanced (5 lb).webp';
import productImage046 from '../assets/Product Images/HTH 42047 Pool Care 1-inch Chlorine Tabs (5 lb).webp';
import productImage047 from '../assets/Product Images/HTH 52025 Cal-Hypo Pool Shock (12 x 13.3 oz).webp';
import productImage048 from '../assets/Product Images/HTH 52040B Pool Shock Ultra Cal-Hypo (6 pack).webp';
import productImage049 from '../assets/Product Images/HTH Alkalinity Up, 5 lb.webp';
import productImage050 from '../assets/Product Images/HTH Calcium Hardness Up, 4 lb.webp';
import productImage051 from '../assets/Product Images/HTH Clarifier Advanced.webp';
import productImage052 from '../assets/Product Images/HTH Metal, Stain _ Scale Control, 32 oz.webp';
import productImage053 from '../assets/Product Images/HTH Pool Algaecide Super Algae Guard 60.webp';
import productImage054 from '../assets/Product Images/HTH Pool Care pH Down, 5 lb.webp';
import productImage055 from '../assets/Product Images/HTH Shock Advanced Cal-Hypo (12 x 1 lb).webp';
import productImage056 from '../assets/Product Images/HTH Shock Advanced Cal-Hypo (6 pack).webp';
import productImage057 from '../assets/Product Images/HTH Swimming Pool Care Algae Guard Ultra.webp';
import productImage058 from '../assets/Product Images/In The Swim 1-Inch Bromine Plus Tablets, 3.5 lb.webp';
import productImage059 from '../assets/Product Images/In The Swim 3-inch Chlorine Tablets 25 lb _ Cal-Hypo Shock (12 x 1 lb).webp';
import productImage060 from '../assets/Product Images/In The Swim 3-inch Chlorine Tablets 50 lb _ 35,000-Gallon Opening Kit.webp';
import productImage061 from '../assets/Product Images/In The Swim 3-inch Chlorine Tablets 50 lb _ Cal-Hypo Shock (24 x 1 lb).webp';
import productImage062 from '../assets/Product Images/In The Swim 3-inch Stabilized Chlorine Tabs (10 lb).webp';
import productImage063 from '../assets/Product Images/In The Swim 3-inch Stabilized Chlorine Tabs (25 lb).webp';
import productImage064 from '../assets/Product Images/In The Swim 3-inch Stabilized Chlorine Tabs (5 lb).webp';
import productImage065 from '../assets/Product Images/In The Swim 3-inch Stabilized Chlorine Tabs (50 lb).webp';
import productImage066 from '../assets/Product Images/In The Swim Alkalinity Increaser, 25 lb.webp';
import productImage067 from '../assets/Product Images/In The Swim Cal-Hypo Pool Shock 68_ (12 x 1 lb).webp';
import productImage068 from '../assets/Product Images/In The Swim Calcium Hardness Increaser, 45 lb.webp';
import productImage069 from '../assets/Product Images/In The Swim pH Reducer, 30 lb.webp';
import productImage070 from '../assets/Product Images/INTEX 10 ft Round Easy Set Pool Cover.webp';
import productImage071 from '../assets/Product Images/INTEX 2,100 GPH Krystal Clear Sand Filter Pump.webp';
import productImage072 from '../assets/Product Images/INTEX 2,800 GPH Krystal Clear Sand Filter Pump.webp';
import productImage073 from '../assets/Product Images/INTEX 28021E 10 ft Easy Set Pool Cover.webp';
import productImage074 from '../assets/Product Images/INTEX 3,000 GPH Krystal Clear Sand Filter Pump.webp';
import productImage075 from '../assets/Product Images/INTEX C1000 Cartridge Filter Pump (1000 GPH).webp';
import productImage076 from '../assets/Product Images/JNW 7-in-1 Pool Test Strips (100).webp';
import productImage077 from '../assets/Product Images/JNW 7-in-1 Pool Test Strips (150).webp';
import productImage078 from '../assets/Product Images/KOKIDO Rechargeable Handheld Pool Vacuum _ Pole.webp';
import productImage079 from '../assets/Product Images/Leisure Time Spa Bromine Tablets, 2.2 lb.webp';
import productImage080 from '../assets/Product Images/Lime Pool 7-Way PoolSpa Test Strips (100).webp';
import productImage081 from "../assets/Product Images/Morton Professional's Choice Pool Salt, 40 lb.webp";
import productImage082 from '../assets/Product Images/Natural Chemistry PHOSfree, 3 L.webp';
import productImage083 from '../assets/Product Images/Pool Filter  Skimmer Socks (50 pack).webp';
import productImage084 from '../assets/Product Images/Poolmaster 5-inch Stainless Steel Algae Detail Brush.webp';
import productImage085 from '../assets/Product Images/PoolMr Rechargeable Handheld Pool Vacuum.webp';
import productImage086 from '../assets/Product Images/PoolSpa Chlorine and pH 2-Way Test Kit.webp';
import productImage087 from '../assets/Product Images/Poolvio Brush _ Pole _ Skimmer Kit.webp';
import productImage088 from '../assets/Product Images/POOLWHALE Leaf Skimmer Net with Adjustable Pole.webp';
import productImage089 from '../assets/Product Images/POOLWHALE Professional Deep Leaf Skimmer Net.webp';
import productImage090 from '../assets/Product Images/Sepetrel 17.5-inch Reinforced Pool Brush.webp';
import productImage091 from '../assets/Product Images/Sepetrel Deluxe Above-Ground Cleaning Kit.webp';
import productImage092 from '../assets/Product Images/Sepetrel Heavy-Duty Flat Leaf Skimmer Net.webp';
import productImage093 from '../assets/Product Images/Sepetrel Round Pool Brush with Aluminum Back.webp';
import productImage094 from '../assets/Product Images/Sun2Solar Blue 24 ft Round Solar Cover (12 mil).webp';
import productImage095 from '../assets/Product Images/Sunnyglade Heavy-Duty Fine Mesh Leaf Rake.webp';
import productImage096 from '../assets/Product Images/Superior Pump 91250 14 HP Submersible Utility Pump.webp';
import productImage097 from '../assets/Product Images/TABIT 3-inch Chlorinating Tabs (25 lb).webp';
import productImage098 from '../assets/Product Images/Taylor K-1004 DPD PoolSpa Test Kit (includes bromine).webp';
import productImage099 from '../assets/Product Images/Taylor K-1766 Saltwater Chloride Drop Test.webp';
import productImage100 from '../assets/Product Images/Taylor K-2006 FAS-DPD Complete Pool Test Kit.webp';
import productImage101 from '../assets/Product Images/TempPro Wireless Digital Floating Pool Thermometer.webp';
import productImage102 from '../assets/Product Images/U.S. Pool Supply 5 ft Leaf Skimmer Net with Pole.webp';
import productImage103 from '../assets/Product Images/Xtremeclear 3-inch Tri-Chlor Tabs (5 lb).webp';
import productImage104 from '../assets/Product Images/XY-WQ Floating Turtle Pool Thermometer.webp';

// ─── Learn: chapter icons ────────────────────────────────────────────────────
import learnChapter01 from '../assets/graphics/learn/chapters/c01.webp';
import learnChapter02 from '../assets/graphics/learn/chapters/c02.webp';
import learnChapter03 from '../assets/graphics/learn/chapters/c03.webp';
import learnChapter04 from '../assets/graphics/learn/chapters/c04.webp';
import learnChapter05 from '../assets/graphics/learn/chapters/c05.webp';
import learnChapter06 from '../assets/graphics/learn/chapters/c06.webp';
import learnChapter07 from '../assets/graphics/learn/chapters/c07.webp';
import learnChapter08 from '../assets/graphics/learn/chapters/c08.webp';
import learnChapter09 from '../assets/graphics/learn/chapters/c09.webp';
import learnChapter10 from '../assets/graphics/learn/chapters/c10.webp';
import learnChapter11 from '../assets/graphics/learn/chapters/c11.webp';
import learnChapter12 from '../assets/graphics/learn/chapters/c12.webp';

// ─── Learn: lesson card diagrams ─────────────────────────────────────────────
import learnDiagramBasket from '../assets/graphics/learn/diagrams/basket.webp';
import learnDiagramBell from '../assets/graphics/learn/diagrams/bell.webp';
import learnDiagramBook from '../assets/graphics/learn/diagrams/book.webp';
import learnDiagramBottle from '../assets/graphics/learn/diagrams/bottle.webp';
import learnDiagramBrownSpot from '../assets/graphics/learn/diagrams/brownSpot.webp';
import learnDiagramBrush from '../assets/graphics/learn/diagrams/brush.webp';
import learnDiagramBubbles from '../assets/graphics/learn/diagrams/bubbles.webp';
import learnDiagramBucket from '../assets/graphics/learn/diagrams/bucket.webp';
import learnDiagramCalendar from '../assets/graphics/learn/diagrams/calendar.webp';
import learnDiagramCamera from '../assets/graphics/learn/diagrams/camera.webp';
import learnDiagramCartridge from '../assets/graphics/learn/diagrams/cartridge.webp';
import learnDiagramChart from '../assets/graphics/learn/diagrams/chart.webp';
import learnDiagramClear from '../assets/graphics/learn/diagrams/clear.webp';
import learnDiagramClipboard from '../assets/graphics/learn/diagrams/clipboard.webp';
import learnDiagramClock from '../assets/graphics/learn/diagrams/clock.webp';
import learnDiagramCold from '../assets/graphics/learn/diagrams/cold.webp';
import learnDiagramDeFilter from '../assets/graphics/learn/diagrams/deFilter.webp';
import learnDiagramDepth from '../assets/graphics/learn/diagrams/depth.webp';
import learnDiagramEquipmentLabel from '../assets/graphics/learn/diagrams/equipmentLabel.webp';
import learnDiagramEye from '../assets/graphics/learn/diagrams/eye.webp';
import learnDiagramFilter from '../assets/graphics/learn/diagrams/filter.webp';
import learnDiagramFloorDirt from '../assets/graphics/learn/diagrams/floorDirt.webp';
import learnDiagramFlowLoop from '../assets/graphics/learn/diagrams/flowLoop.webp';
import learnDiagramFoam from '../assets/graphics/learn/diagrams/foam.webp';
import learnDiagramGauge from '../assets/graphics/learn/diagrams/gauge.webp';
import learnDiagramGranules from '../assets/graphics/learn/diagrams/granules.webp';
import learnDiagramGreen from '../assets/graphics/learn/diagrams/green.webp';
import learnDiagramGreenHaze from '../assets/graphics/learn/diagrams/greenHaze.webp';
import learnDiagramGreenSpot from '../assets/graphics/learn/diagrams/greenSpot.webp';
import learnDiagramHaze from '../assets/graphics/learn/diagrams/haze.webp';
import learnDiagramHeater from '../assets/graphics/learn/diagrams/heater.webp';
import learnDiagramJet from '../assets/graphics/learn/diagrams/jet.webp';
import learnDiagramJetWeak from '../assets/graphics/learn/diagrams/jetWeak.webp';
import learnDiagramLeak from '../assets/graphics/learn/diagrams/leak.webp';
import learnDiagramLeaves from '../assets/graphics/learn/diagrams/leaves.webp';
import learnDiagramLock from '../assets/graphics/learn/diagrams/lock.webp';
import learnDiagramMeasure from '../assets/graphics/learn/diagrams/measure.webp';
import learnDiagramMilky from '../assets/graphics/learn/diagrams/milky.webp';
import learnDiagramNet from '../assets/graphics/learn/diagrams/net.webp';
import learnDiagramOdor from '../assets/graphics/learn/diagrams/odor.webp';
import learnDiagramPhHigh from '../assets/graphics/learn/diagrams/phHigh.webp';
import learnDiagramPhLow from '../assets/graphics/learn/diagrams/phLow.webp';
import learnDiagramPhScale from '../assets/graphics/learn/diagrams/phScale.webp';
import learnDiagramPhone from '../assets/graphics/learn/diagrams/phone.webp';
import learnDiagramPipe from '../assets/graphics/learn/diagrams/pipe.webp';
import learnDiagramPuddle from '../assets/graphics/learn/diagrams/puddle.webp';
import learnDiagramPump from '../assets/graphics/learn/diagrams/pump.webp';
import learnDiagramPumpNoise from '../assets/graphics/learn/diagrams/pumpNoise.webp';
import learnDiagramRain from '../assets/graphics/learn/diagrams/rain.webp';
import learnDiagramRepeat from '../assets/graphics/learn/diagrams/repeat.webp';
import learnDiagramReview from '../assets/graphics/learn/diagrams/review.webp';
import learnDiagramRobot from '../assets/graphics/learn/diagrams/robot.webp';
import learnDiagramSaltCell from '../assets/graphics/learn/diagrams/saltCell.webp';
import learnDiagramSaltCrystal from '../assets/graphics/learn/diagrams/saltCrystal.webp';
import learnDiagramSample from '../assets/graphics/learn/diagrams/sample.webp';
import learnDiagramSampleSpot from '../assets/graphics/learn/diagrams/sampleSpot.webp';
import learnDiagramSandFilter from '../assets/graphics/learn/diagrams/sandFilter.webp';
import learnDiagramScale from '../assets/graphics/learn/diagrams/scale.webp';
import learnDiagramShapes from '../assets/graphics/learn/diagrams/shapes.webp';
import learnDiagramShield from '../assets/graphics/learn/diagrams/shield.webp';
import learnDiagramSkimmer from '../assets/graphics/learn/diagrams/skimmer.webp';
import learnDiagramSkimmerHigh from '../assets/graphics/learn/diagrams/skimmerHigh.webp';
import learnDiagramSkimmerLow from '../assets/graphics/learn/diagrams/skimmerLow.webp';
import learnDiagramSpa from '../assets/graphics/learn/diagrams/spa.webp';
import learnDiagramStains from '../assets/graphics/learn/diagrams/stains.webp';
import learnDiagramSteps from '../assets/graphics/learn/diagrams/steps.webp';
import learnDiagramStrip from '../assets/graphics/learn/diagrams/strip.webp';
import learnDiagramSun from '../assets/graphics/learn/diagrams/sun.webp';
import learnDiagramSurface from '../assets/graphics/learn/diagrams/surface.webp';
import learnDiagramSwimmers from '../assets/graphics/learn/diagrams/swimmers.webp';
import learnDiagramTablet from '../assets/graphics/learn/diagrams/tablet.webp';
import learnDiagramTestBr from '../assets/graphics/learn/diagrams/testBr.webp';
import learnDiagramTestCc from '../assets/graphics/learn/diagrams/testCc.webp';
import learnDiagramTestCh from '../assets/graphics/learn/diagrams/testCh.webp';
import learnDiagramTestCl from '../assets/graphics/learn/diagrams/testCl.webp';
import learnDiagramTestCya from '../assets/graphics/learn/diagrams/testCya.webp';
import learnDiagramTestLow from '../assets/graphics/learn/diagrams/testLow.webp';
import learnDiagramTestMetal from '../assets/graphics/learn/diagrams/testMetal.webp';
import learnDiagramTestPair from '../assets/graphics/learn/diagrams/testPair.webp';
import learnDiagramTestPh from '../assets/graphics/learn/diagrams/testPh.webp';
import learnDiagramTestPo from '../assets/graphics/learn/diagrams/testPo.webp';
import learnDiagramTestTa from '../assets/graphics/learn/diagrams/testTa.webp';
import learnDiagramTestTc from '../assets/graphics/learn/diagrams/testTc.webp';
import learnDiagramTestTds from '../assets/graphics/learn/diagrams/testTds.webp';
import learnDiagramVacuum from '../assets/graphics/learn/diagrams/vacuum.webp';
import learnDiagramWind from '../assets/graphics/learn/diagrams/wind.webp';

// ─── Solve Visible Problems: answer images (copied from the sibling package) ──
import problemPhotoAlgaeBlackSpots from '../assets/problems/problem-photos/algae-black-spots.webp';
import problemPhotoAlgaeGreenGrowth from '../assets/problems/problem-photos/algae-green-growth.webp';
import problemPhotoAlgaeGreenNoPatches from '../assets/problems/problem-photos/algae-green-no-patches.webp';
import problemPhotoAlgaeMustardDust from '../assets/problems/problem-photos/algae-mustard-dust.webp';
import problemEntryPhotoClear from '../assets/problems/problem-entry/photo-clear.webp';
import problemEntryPhotoCloudy from '../assets/problems/problem-entry/photo-cloudy.webp';
import problemEntryPhotoGreen from '../assets/problems/problem-entry/photo-green.webp';
import problemEntryPhotoDark from '../assets/problems/problem-entry/photo-dark.webp';
import problemEntryPhotoBrown from '../assets/problems/problem-entry/photo-brown.webp';
import problemEntryPhotoViolet from '../assets/problems/problem-entry/photo-violet.webp';
import problemEntryPhotoFoam from '../assets/problems/problem-entry/photo-foam.webp';
import problemEntryCloudy from '../assets/problems/problem-entry/cloudy.webp';
import problemPhotoClearGreen from '../assets/problems/problem-photos/clear-green.webp';
import problemPhotoCloudyGreenFloatingPollen from '../assets/problems/problem-photos/cloudy-green-floating-pollen.webp';
import problemPhotoCloudyGreenPinkFilm from '../assets/problems/problem-photos/cloudy-green-pink-film.webp';
import problemPhotoCloudyGreen from '../assets/problems/problem-photos/cloudy-green.webp';
import problemPhotoContainerContext from '../assets/problems/problem-photos/container-context.webp';
import problemPhotoDarkLeaves from '../assets/problems/problem-photos/dark-leaves.webp';
import problemPhotoDarkRefill from '../assets/problems/problem-photos/dark-refill.webp';
import problemPhotoDarkSoil from '../assets/problems/problem-photos/dark-soil.webp';
import problemPhotoDarkTint from '../assets/problems/problem-photos/dark-tint.webp';
import problemPhotoEquipmentDry from '../assets/problems/problem-photos/equipment-dry.webp';
import problemPhotoEquipmentFlooded from '../assets/problems/problem-photos/equipment-flooded.webp';
import problemPhotoGreenDebris from '../assets/problems/problem-photos/green-debris.webp';
import problemPhotoGreenSettling from '../assets/problems/problem-photos/green-settling.webp';
import problemPhotoIronWater from '../assets/problems/problem-photos/iron-water.webp';
import problemPhotoLocalizedCloud from '../assets/problems/problem-photos/localized-cloud.webp';
import problemPhotoMilkyPaleDust from '../assets/problems/problem-photos/milky-pale-dust.webp';
import problemPhotoMilkyProductGrains from '../assets/problems/problem-photos/milky-product-grains.webp';
import problemPhotoMilkySurfaceBuildup from '../assets/problems/problem-photos/milky-surface-buildup.webp';
import problemPhotoPlantLeaves from '../assets/problems/problem-photos/plant-leaves.webp';
import problemPhotoPlantMetalStain from '../assets/problems/problem-photos/plant-metal-stain.webp';
import problemPhotoPlantRefill from '../assets/problems/problem-photos/plant-refill.webp';
import problemPhotoPlantSoil from '../assets/problems/problem-photos/plant-soil.webp';
import problemPhotoPurpleWater from '../assets/problems/problem-photos/purple-water.webp';
import problemPhotoSampleBubbles from '../assets/problems/problem-photos/sample-bubbles.webp';
import problemPhotoSampleDebris from '../assets/problems/problem-photos/sample-debris.webp';
import problemPhotoSampleUniform from '../assets/problems/problem-photos/sample-uniform.webp';
import problemPhotoSeparateProducts from '../assets/problems/problem-photos/separate-products.webp';
import problemPhotoWhiteFlakes from '../assets/problems/problem-photos/white-flakes.webp';
import problemPumpCheckClueBasket from '../assets/problems/pump-troubleshooting/clue-basket.webp';
import problemPumpCheckClueBubbles from '../assets/problems/pump-troubleshooting/clue-bubbles.webp';
import problemPumpCheckClueNone from '../assets/problems/pump-troubleshooting/clue-none.webp';
import problemPumpCheckClueReturn from '../assets/problems/pump-troubleshooting/clue-return.webp';
import problemPumpCheckClueSkimmer from '../assets/problems/pump-troubleshooting/clue-skimmer.webp';
import problemPumpCheckClueValve from '../assets/problems/pump-troubleshooting/clue-valve.webp';
import problemPumpCheckSymptomGrinding from '../assets/problems/pump-troubleshooting/symptom-grinding.webp';
import problemPumpCheckSymptomHeat from '../assets/problems/pump-troubleshooting/symptom-heat.webp';
import problemPumpCheckSymptomStop from '../assets/problems/pump-troubleshooting/symptom-stop.webp';
import problemPumpCheckSymptomTrip from '../assets/problems/pump-troubleshooting/symptom-trip.webp';
import problemPumpPumpFault from '../assets/problems/pump-visuals/pump-fault.webp';
import problemPumpPumpNormalCycle from '../assets/problems/pump-visuals/pump-normal-cycle.webp';
import problemPumpPumpOff from '../assets/problems/pump-visuals/pump-off.webp';
import problemPumpPumpPrime from '../assets/problems/pump-visuals/pump-prime.webp';
import problemPumpPumpRunning from '../assets/problems/pump-visuals/pump-running.webp';
import problemPumpPumpUnknown from '../assets/problems/pump-visuals/pump-unknown.webp';
import problemArtChemicalContactCorrect from '../assets/problems/troubleshooting-art/chemical-contact-correct.webp';
import problemArtChemicalContactExtra from '../assets/problems/troubleshooting-art/chemical-contact-extra.webp';
import problemArtChemicalContactMixed from '../assets/problems/troubleshooting-art/chemical-contact-mixed.webp';
import problemArtChemicalContactUnknown from '../assets/problems/troubleshooting-art/chemical-contact-unknown.webp';
import problemArtChemicalReactionContainer from '../assets/problems/troubleshooting-art/chemical-reaction-container.webp';
import problemArtChemicalReactionExposure from '../assets/problems/troubleshooting-art/chemical-reaction-exposure.webp';
import problemArtChemicalReactionWater from '../assets/problems/troubleshooting-art/chemical-reaction-water.webp';
import problemArtChlorineChartHigh from '../assets/problems/troubleshooting-art/chlorine-chart-high.webp';
import problemArtChlorineChartLow from '../assets/problems/troubleshooting-art/chlorine-chart-low.webp';
import problemArtChlorineChartMid from '../assets/problems/troubleshooting-art/chlorine-chart-mid.webp';
import problemArtChlorineChartUnknown from '../assets/problems/troubleshooting-art/chlorine-chart-unknown.webp';
import problemArtChlorineChartUnreadable from '../assets/problems/troubleshooting-art/chlorine-chart-unreadable.webp';
import problemArtChlorineDropsLowest from '../assets/problems/troubleshooting-art/chlorine-drops-lowest.webp';
import problemArtChlorineDropsOutside from '../assets/problems/troubleshooting-art/chlorine-drops-outside.webp';
import problemArtChlorineDropsUnknown from '../assets/problems/troubleshooting-art/chlorine-drops-unknown.webp';
import problemArtChlorineDropsUnreadable from '../assets/problems/troubleshooting-art/chlorine-drops-unreadable.webp';
import problemArtChlorineDropsWithin from '../assets/problems/troubleshooting-art/chlorine-drops-within.webp';
import problemArtChlorineNumericLowest from '../assets/problems/troubleshooting-art/chlorine-numeric-lowest.webp';
import problemArtChlorineNumericOutside from '../assets/problems/troubleshooting-art/chlorine-numeric-outside.webp';
import problemArtChlorineNumericUnknown from '../assets/problems/troubleshooting-art/chlorine-numeric-unknown.webp';
import problemArtChlorineNumericUnreadable from '../assets/problems/troubleshooting-art/chlorine-numeric-unreadable.webp';
import problemArtChlorineNumericWithin from '../assets/problems/troubleshooting-art/chlorine-numeric-within.webp';
import problemArtCleanerBatteryHazard from '../assets/problems/troubleshooting-art/cleaner-battery-hazard.webp';
import problemArtCleanerControlAlert from '../assets/problems/troubleshooting-art/cleaner-control-alert.webp';
import problemArtCleanerControlBattery from '../assets/problems/troubleshooting-art/cleaner-control-battery.webp';
import problemArtCleanerControlOffline from '../assets/problems/troubleshooting-art/cleaner-control-offline.webp';
import problemArtCleanerControlPause from '../assets/problems/troubleshooting-art/cleaner-control-pause.webp';
import problemArtCleanerControlUnknown from '../assets/problems/troubleshooting-art/cleaner-control-unknown.webp';
import problemArtCleanerControlUnresolved from '../assets/problems/troubleshooting-art/cleaner-control-unresolved.webp';
import problemArtCleanerDebrisClean from '../assets/problems/troubleshooting-art/cleaner-debris-clean.webp';
import problemArtCleanerDebrisDamaged from '../assets/problems/troubleshooting-art/cleaner-debris-damaged.webp';
import problemArtCleanerDebrisFull from '../assets/problems/troubleshooting-art/cleaner-debris-full.webp';
import problemArtCleanerDebrisUnknown from '../assets/problems/troubleshooting-art/cleaner-debris-unknown.webp';
import problemArtCleanerDrainHazard from '../assets/problems/troubleshooting-art/cleaner-drain-hazard.webp';
import problemArtCleanerElectrical from '../assets/problems/troubleshooting-art/cleaner-electrical.webp';
import problemArtCleanerInspectionUnknown from '../assets/problems/troubleshooting-art/cleaner-inspection-unknown.webp';
import problemArtCleanerSafe from '../assets/problems/troubleshooting-art/cleaner-safe.webp';
import problemArtEquipmentAreaDry from '../assets/problems/troubleshooting-art/equipment-area-dry.webp';
import problemArtEquipmentAreaElectrical from '../assets/problems/troubleshooting-art/equipment-area-electrical.webp';
import problemArtEquipmentAreaErosion from '../assets/problems/troubleshooting-art/equipment-area-erosion.webp';
import problemArtEquipmentAreaUnknown from '../assets/problems/troubleshooting-art/equipment-area-unknown.webp';
import problemArtFilterHazard from '../assets/problems/troubleshooting-art/filter-hazard.webp';
import problemArtPoolOverflow from '../assets/problems/troubleshooting-art/pool-overflow.webp';
import problemArtPoolSourceDirect from '../assets/problems/troubleshooting-art/pool-source-direct.webp';
import problemArtPoolSourceRunoff from '../assets/problems/troubleshooting-art/pool-source-runoff.webp';
import problemArtPoolSourceUnknown from '../assets/problems/troubleshooting-art/pool-source-unknown.webp';
import problemArtSkimmerLevelLow from '../assets/problems/troubleshooting-art/skimmer-level-low.webp';
import problemArtSkimmerLevelNormal from '../assets/problems/troubleshooting-art/skimmer-level-normal.webp';
import problemArtSurfaceSourceFire from '../assets/problems/troubleshooting-art/surface-source-fire.webp';
import problemArtSurfaceSourceFuel from '../assets/problems/troubleshooting-art/surface-source-fuel.webp';
import problemArtSurfaceSourceOrdinary from '../assets/problems/troubleshooting-art/surface-source-ordinary.webp';
import problemArtSurfaceSourceProduct from '../assets/problems/troubleshooting-art/surface-source-product.webp';
import problemArtSurfaceSourceRunoff from '../assets/problems/troubleshooting-art/surface-source-runoff.webp';
import problemArtSurfaceSourceSoap from '../assets/problems/troubleshooting-art/surface-source-soap.webp';
import problemArtSurfaceSourceUnknown from '../assets/problems/troubleshooting-art/surface-source-unknown.webp';
import problemArtTestMethodColor from '../assets/problems/troubleshooting-art/test-method-color.webp';
import problemArtTestMethodCount from '../assets/problems/troubleshooting-art/test-method-count.webp';
import problemArtTestMethodDigital from '../assets/problems/troubleshooting-art/test-method-digital.webp';
import problemArtTestMethodStore from '../assets/problems/troubleshooting-art/test-method-store.webp';
import problemArtTestMethodStrip from '../assets/problems/troubleshooting-art/test-method-strip.webp';
import problemWhiteMaterialAttachedCrust from '../assets/problems/white-material/attached-crust.webp';
import problemWhiteMaterialLooseDust from '../assets/problems/white-material/loose-dust.webp';
import problemWhiteMaterialNewFinishDust from '../assets/problems/white-material/new-finish-dust.webp';
import problemWhiteMaterialPeelingFinish from '../assets/problems/white-material/peeling-finish.webp';
import problemWhiteMaterialProductGrains from '../assets/problems/white-material/product-grains.webp';
import infoCardArt_filter_cartridge from '../assets/problems/info-cards/filter~cartridge.webp';
import infoCardArt_filter_cartridge_es from '../assets/problems/info-cards/filter~cartridge~es.webp';
import infoCardArt_filter_de from '../assets/problems/info-cards/filter~de.webp';
import infoCardArt_filter_de_es from '../assets/problems/info-cards/filter~de~es.webp';
import infoCardArt_filter_sand from '../assets/problems/info-cards/filter~sand.webp';
import infoCardArt_filter_sand_es from '../assets/problems/info-cards/filter~sand~es.webp';
import infoCardArt_access_alarms_art from '../assets/problems/info-cards/access-alarms~art.webp';
import infoCardArt_access_alarms_art_es from '../assets/problems/info-cards/access-alarms~art~es.webp';
import infoCardArt_access_entry_art from '../assets/problems/info-cards/access-entry~art.webp';
import infoCardArt_access_entry_art_es from '../assets/problems/info-cards/access-entry~art~es.webp';
import infoCardArt_access_gate_parts_art from '../assets/problems/info-cards/access-gate-parts~art.webp';
import infoCardArt_access_gate_parts_art_es from '../assets/problems/info-cards/access-gate-parts~art~es.webp';
import infoCardArt_access_layers_art from '../assets/problems/info-cards/access-layers~art.webp';
import infoCardArt_access_layers_art_es from '../assets/problems/info-cards/access-layers~art~es.webp';
import infoCardArt_alkalinity_art from '../assets/problems/info-cards/alkalinity~art.webp';
import infoCardArt_alkalinity_art_es from '../assets/problems/info-cards/alkalinity~art~es.webp';
import infoCardArt_animal_water_0 from '../assets/problems/info-cards/animal-water~0.webp';
import infoCardArt_animal_water_0_es from '../assets/problems/info-cards/animal-water~0~es.webp';
import infoCardArt_autofill_art from '../assets/problems/info-cards/autofill~art.webp';
import infoCardArt_autofill_art_es from '../assets/problems/info-cards/autofill~art~es.webp';
import infoCardArt_backwash_discharge_art from '../assets/problems/info-cards/backwash-discharge~art.webp';
import infoCardArt_backwash_discharge_art_es from '../assets/problems/info-cards/backwash-discharge~art~es.webp';
import infoCardArt_balance_measurements_art from '../assets/problems/info-cards/balance-measurements~art.webp';
import infoCardArt_balance_measurements_art_es from '../assets/problems/info-cards/balance-measurements~art~es.webp';
import infoCardArt_balance_targets_art from '../assets/problems/info-cards/balance-targets~art.webp';
import infoCardArt_balance_targets_art_es from '../assets/problems/info-cards/balance-targets~art~es.webp';
import infoCardArt_black_algae_brush_0 from '../assets/problems/info-cards/black-algae-brush~0.webp';
import infoCardArt_black_algae_finish_0 from '../assets/problems/info-cards/black-algae-finish~0.webp';
import infoCardArt_black_algae_untreated_0 from '../assets/problems/info-cards/black-algae-untreated~0.webp';
import infoCardArt_bucket_test_art from '../assets/problems/info-cards/bucket-test~art.webp';
import infoCardArt_bucket_test_art_es from '../assets/problems/info-cards/bucket-test~art~es.webp';
import infoCardArt_calcium_hardness_art from '../assets/problems/info-cards/calcium-hardness~art.webp';
import infoCardArt_calcium_hardness_art_es from '../assets/problems/info-cards/calcium-hardness~art~es.webp';
import infoCardArt_chemical_label_art from '../assets/problems/info-cards/chemical-label~art.webp';
import infoCardArt_chemical_label_art_es from '../assets/problems/info-cards/chemical-label~art~es.webp';
import infoCardArt_chlorine_demand_art from '../assets/problems/info-cards/chlorine-demand~art.webp';
import infoCardArt_chlorine_demand_art_es from '../assets/problems/info-cards/chlorine-demand~art~es.webp';
import infoCardArt_chlorine_false_low_art from '../assets/problems/info-cards/chlorine-false-low~art.webp';
import infoCardArt_chlorine_false_low_art_es from '../assets/problems/info-cards/chlorine-false-low~art~es.webp';
import infoCardArt_chlorine_target_art from '../assets/problems/info-cards/chlorine-target~art.webp';
import infoCardArt_chlorine_target_art_es from '../assets/problems/info-cards/chlorine-target~art~es.webp';
import infoCardArt_chlorine_art from '../assets/problems/info-cards/chlorine~art.webp';
import infoCardArt_chlorine_art_es from '../assets/problems/info-cards/chlorine~art~es.webp';
import infoCardArt_cleaner_booster_art from '../assets/problems/info-cards/cleaner-booster~art.webp';
import infoCardArt_cleaner_booster_art_es from '../assets/problems/info-cards/cleaner-booster~art~es.webp';
import infoCardArt_cleaner_cable_layout_art from '../assets/problems/info-cards/cleaner-cable-layout~art.webp';
import infoCardArt_cleaner_cable_layout_art_es from '../assets/problems/info-cards/cleaner-cable-layout~art~es.webp';
import infoCardArt_cleaner_collector_0 from '../assets/problems/info-cards/cleaner-collector~0.webp';
import infoCardArt_cleaner_collector_0_es from '../assets/problems/info-cards/cleaner-collector~0~es.webp';
import infoCardArt_cleaner_coverage_art from '../assets/problems/info-cards/cleaner-coverage~art.webp';
import infoCardArt_cleaner_coverage_art_es from '../assets/problems/info-cards/cleaner-coverage~art~es.webp';
import infoCardArt_cleaner_dirt_source_art from '../assets/problems/info-cards/cleaner-dirt-source~art.webp';
import infoCardArt_cleaner_dirt_source_art_es from '../assets/problems/info-cards/cleaner-dirt-source~art~es.webp';
import infoCardArt_cleaner_layout_art from '../assets/problems/info-cards/cleaner-layout~art.webp';
import infoCardArt_cleaner_layout_art_es from '../assets/problems/info-cards/cleaner-layout~art~es.webp';
import infoCardArt_cleaner_model_label_art from '../assets/problems/info-cards/cleaner-model-label~art.webp';
import infoCardArt_cleaner_model_label_art_es from '../assets/problems/info-cards/cleaner-model-label~art~es.webp';
import infoCardArt_cleaner_pool_flow_art from '../assets/problems/info-cards/cleaner-pool-flow~art.webp';
import infoCardArt_cleaner_pool_flow_art_es from '../assets/problems/info-cards/cleaner-pool-flow~art~es.webp';
import infoCardArt_cleaner_stick_point_art from '../assets/problems/info-cards/cleaner-stick-point~art.webp';
import infoCardArt_cleaner_stick_point_art_es from '../assets/problems/info-cards/cleaner-stick-point~art~es.webp';
import infoCardArt_cleaner_types_art from '../assets/problems/info-cards/cleaner-types~art.webp';
import infoCardArt_cleaner_types_art_es from '../assets/problems/info-cards/cleaner-types~art~es.webp';
import infoCardArt_combined_chlorine_art from '../assets/problems/info-cards/combined-chlorine~art.webp';
import infoCardArt_combined_chlorine_art_es from '../assets/problems/info-cards/combined-chlorine~art~es.webp';
import infoCardArt_control_connection_art from '../assets/problems/info-cards/control-connection~art.webp';
import infoCardArt_control_connection_art_es from '../assets/problems/info-cards/control-connection~art~es.webp';
import infoCardArt_control_modes_art from '../assets/problems/info-cards/control-modes~art.webp';
import infoCardArt_control_modes_art_es from '../assets/problems/info-cards/control-modes~art~es.webp';
import infoCardArt_control_schedule_art from '../assets/problems/info-cards/control-schedule~art.webp';
import infoCardArt_control_schedule_art_es from '../assets/problems/info-cards/control-schedule~art~es.webp';
import infoCardArt_cover_safety_art from '../assets/problems/info-cards/cover-safety~art.webp';
import infoCardArt_cover_safety_art_es from '../assets/problems/info-cards/cover-safety~art~es.webp';
import infoCardArt_cya_low_art from '../assets/problems/info-cards/cya-low~art.webp';
import infoCardArt_cya_low_art_es from '../assets/problems/info-cards/cya-low~art~es.webp';
import infoCardArt_dark_spots_art from '../assets/problems/info-cards/dark-spots~art.webp';
import infoCardArt_dark_spots_art_es from '../assets/problems/info-cards/dark-spots~art~es.webp';
import infoCardArt_disinfection_clock_art from '../assets/problems/info-cards/disinfection-clock~art.webp';
import infoCardArt_disinfection_clock_art_es from '../assets/problems/info-cards/disinfection-clock~art~es.webp';
import infoCardArt_disinfection_restart_art from '../assets/problems/info-cards/disinfection-restart~art.webp';
import infoCardArt_disinfection_restart_art_es from '../assets/problems/info-cards/disinfection-restart~art~es.webp';
import infoCardArt_drain_cover_from_deck_art from '../assets/problems/info-cards/drain-cover-from-deck~art.webp';
import infoCardArt_drain_cover_from_deck_art_es from '../assets/problems/info-cards/drain-cover-from-deck~art~es.webp';
import infoCardArt_drip_notes_art from '../assets/problems/info-cards/drip-notes~art.webp';
import infoCardArt_drip_notes_art_es from '../assets/problems/info-cards/drip-notes~art~es.webp';
import infoCardArt_equipment_model_art from '../assets/problems/info-cards/equipment-model~art.webp';
import infoCardArt_equipment_model_art_es from '../assets/problems/info-cards/equipment-model~art~es.webp';
import infoCardArt_fill_water_test_art from '../assets/problems/info-cards/fill-water-test~art.webp';
import infoCardArt_fill_water_test_art_es from '../assets/problems/info-cards/fill-water-test~art~es.webp';
import infoCardArt_filter_air_relief_art from '../assets/problems/info-cards/filter-air-relief~art.webp';
import infoCardArt_filter_air_relief_art_es from '../assets/problems/info-cards/filter-air-relief~art~es.webp';
import infoCardArt_filter_air_valve_startup_0 from '../assets/problems/info-cards/filter-air-valve-startup~0.webp';
import infoCardArt_filter_air_valve_startup_0_es from '../assets/problems/info-cards/filter-air-valve-startup~0~es.webp';
import infoCardArt_filter_bypass_test_art from '../assets/problems/info-cards/filter-bypass-test~art.webp';
import infoCardArt_filter_bypass_test_art_es from '../assets/problems/info-cards/filter-bypass-test~art~es.webp';
import infoCardArt_filter_cleaning_overview_1 from '../assets/problems/info-cards/filter-cleaning-overview~1.webp';
import infoCardArt_filter_cleaning_overview_1_es from '../assets/problems/info-cards/filter-cleaning-overview~1~es.webp';
import infoCardArt_filter_media_or_debris_art from '../assets/problems/info-cards/filter-media-or-debris~art.webp';
import infoCardArt_filter_media_or_debris_art_es from '../assets/problems/info-cards/filter-media-or-debris~art~es.webp';
import infoCardArt_filter_reading_1 from '../assets/problems/info-cards/filter-reading~1.webp';
import infoCardArt_filter_reading_1_es from '../assets/problems/info-cards/filter-reading~1~es.webp';
import infoCardArt_fire_draining_art from '../assets/problems/info-cards/fire-draining~art.webp';
import infoCardArt_fire_draining_art_es from '../assets/problems/info-cards/fire-draining~art~es.webp';
import infoCardArt_fire_protection_art from '../assets/problems/info-cards/fire-protection~art.webp';
import infoCardArt_fire_protection_art_es from '../assets/problems/info-cards/fire-protection~art~es.webp';
import infoCardArt_fire_sources_art from '../assets/problems/info-cards/fire-sources~art.webp';
import infoCardArt_fire_sources_art_es from '../assets/problems/info-cards/fire-sources~art~es.webp';
import infoCardArt_growth_lookalikes_2 from '../assets/problems/info-cards/growth-lookalikes~2.webp';
import infoCardArt_growth_lookalikes_2_es from '../assets/problems/info-cards/growth-lookalikes~2~es.webp';
import infoCardArt_growth_lookalikes_art from '../assets/problems/info-cards/growth-lookalikes~art.webp';
import infoCardArt_growth_lookalikes_art_es from '../assets/problems/info-cards/growth-lookalikes~art~es.webp';
import infoCardArt_growth_treatment_2 from '../assets/problems/info-cards/growth-treatment~2.webp';
import infoCardArt_growth_treatment_2_es from '../assets/problems/info-cards/growth-treatment~2~es.webp';
import infoCardArt_heater_bypass_0 from '../assets/problems/info-cards/heater-bypass~0.webp';
import infoCardArt_heater_bypass_0_es from '../assets/problems/info-cards/heater-bypass~0~es.webp';
import infoCardArt_heater_code_notes_art from '../assets/problems/info-cards/heater-code-notes~art.webp';
import infoCardArt_heater_code_notes_art_es from '../assets/problems/info-cards/heater-code-notes~art~es.webp';
import infoCardArt_heater_startup_art from '../assets/problems/info-cards/heater-startup~art.webp';
import infoCardArt_heater_startup_art_es from '../assets/problems/info-cards/heater-startup~art~es.webp';
import infoCardArt_heating_controls_art from '../assets/problems/info-cards/heating-controls~art.webp';
import infoCardArt_heating_controls_art_es from '../assets/problems/info-cards/heating-controls~art~es.webp';
import infoCardArt_heating_pauses_art from '../assets/problems/info-cards/heating-pauses~art.webp';
import infoCardArt_heating_pauses_art_es from '../assets/problems/info-cards/heating-pauses~art~es.webp';
import infoCardArt_heating_temperature_art from '../assets/problems/info-cards/heating-temperature~art.webp';
import infoCardArt_heating_temperature_art_es from '../assets/problems/info-cards/heating-temperature~art~es.webp';
import infoCardArt_heating_types_0 from '../assets/problems/info-cards/heating-types~0.webp';
import infoCardArt_heating_types_0_es from '../assets/problems/info-cards/heating-types~0~es.webp';
import infoCardArt_light_controls_art from '../assets/problems/info-cards/light-controls~art.webp';
import infoCardArt_light_controls_art_es from '../assets/problems/info-cards/light-controls~art~es.webp';
import infoCardArt_metal_stain_art from '../assets/problems/info-cards/metal-stain~art.webp';
import infoCardArt_metal_stain_art_es from '../assets/problems/info-cards/metal-stain~art~es.webp';
import infoCardArt_normal_water_level_1 from '../assets/problems/info-cards/normal-water-level~1.webp';
import infoCardArt_normal_water_level_1_es from '../assets/problems/info-cards/normal-water-level~1~es.webp';
import infoCardArt_overnight_chlorine_art from '../assets/problems/info-cards/overnight-chlorine~art.webp';
import infoCardArt_overnight_chlorine_art_es from '../assets/problems/info-cards/overnight-chlorine~art~es.webp';
import infoCardArt_ph_test_number_art from '../assets/problems/info-cards/ph-test-number~art.webp';
import infoCardArt_ph_test_number_art_es from '../assets/problems/info-cards/ph-test-number~art~es.webp';
import infoCardArt_phosphate_remover_label_art from '../assets/problems/info-cards/phosphate-remover-label~art.webp';
import infoCardArt_phosphate_remover_label_art_es from '../assets/problems/info-cards/phosphate-remover-label~art~es.webp';
import infoCardArt_phosphate_test_reading_art from '../assets/problems/info-cards/phosphate-test-reading~art.webp';
import infoCardArt_phosphate_test_reading_art_es from '../assets/problems/info-cards/phosphate-test-reading~art~es.webp';
import infoCardArt_ph_art from '../assets/problems/info-cards/ph~art.webp';
import infoCardArt_ph_art_es from '../assets/problems/info-cards/ph~art~es.webp';
import infoCardArt_pollen_growth_art from '../assets/problems/info-cards/pollen-growth~art.webp';
import infoCardArt_pollen_growth_art_es from '../assets/problems/info-cards/pollen-growth~art~es.webp';
import infoCardArt_pool_fittings_art from '../assets/problems/info-cards/pool-fittings~art.webp';
import infoCardArt_pool_fittings_art_es from '../assets/problems/info-cards/pool-fittings~art~es.webp';
import infoCardArt_pool_spa_water_path_art from '../assets/problems/info-cards/pool-spa-water-path~art.webp';
import infoCardArt_pool_spa_water_path_art_es from '../assets/problems/info-cards/pool-spa-water-path~art~es.webp';
import infoCardArt_product_dose_art from '../assets/problems/info-cards/product-dose~art.webp';
import infoCardArt_product_dose_art_es from '../assets/problems/info-cards/product-dose~art~es.webp';
import infoCardArt_pump_lid_seal_art from '../assets/problems/info-cards/pump-lid-seal~art.webp';
import infoCardArt_pump_lid_seal_art_es from '../assets/problems/info-cards/pump-lid-seal~art~es.webp';
import infoCardArt_pump_prime_1 from '../assets/problems/info-cards/pump-prime~1.webp';
import infoCardArt_pump_prime_1_es from '../assets/problems/info-cards/pump-prime~1~es.webp';
import infoCardArt_pump_start_signs_art from '../assets/problems/info-cards/pump-start-signs~art.webp';
import infoCardArt_pump_start_signs_art_es from '../assets/problems/info-cards/pump-start-signs~art~es.webp';
import infoCardArt_pump_symptoms_1 from '../assets/problems/info-cards/pump-symptoms~1.webp';
import infoCardArt_pump_symptoms_1_es from '../assets/problems/info-cards/pump-symptoms~1~es.webp';
import infoCardArt_pump_weak_jets_art from '../assets/problems/info-cards/pump-weak-jets~art.webp';
import infoCardArt_pump_weak_jets_art_es from '../assets/problems/info-cards/pump-weak-jets~art~es.webp';
import infoCardArt_rain_or_flood_0 from '../assets/problems/info-cards/rain-or-flood~0.webp';
import infoCardArt_rain_or_flood_0_es from '../assets/problems/info-cards/rain-or-flood~0~es.webp';
import infoCardArt_return_jet_art from '../assets/problems/info-cards/return-jet~art.webp';
import infoCardArt_return_jet_art_es from '../assets/problems/info-cards/return-jet~art~es.webp';
import infoCardArt_salt_alert_reading_art from '../assets/problems/info-cards/salt-alert-reading~art.webp';
import infoCardArt_salt_alert_reading_art_es from '../assets/problems/info-cards/salt-alert-reading~art~es.webp';
import infoCardArt_salt_cell_care_1 from '../assets/problems/info-cards/salt-cell-care~1.webp';
import infoCardArt_salt_cell_care_1_es from '../assets/problems/info-cards/salt-cell-care~1~es.webp';
import infoCardArt_salt_control_location_1 from '../assets/problems/info-cards/salt-control-location~1.webp';
import infoCardArt_salt_control_location_1_es from '../assets/problems/info-cards/salt-control-location~1~es.webp';
import infoCardArt_salt_output_percent_art from '../assets/problems/info-cards/salt-output-percent~art.webp';
import infoCardArt_salt_output_percent_art_es from '../assets/problems/info-cards/salt-output-percent~art~es.webp';
import infoCardArt_salt_reading_1 from '../assets/problems/info-cards/salt-reading~1.webp';
import infoCardArt_salt_reading_1_es from '../assets/problems/info-cards/salt-reading~1~es.webp';
import infoCardArt_salt_system_1 from '../assets/problems/info-cards/salt-system~1.webp';
import infoCardArt_salt_system_1_es from '../assets/problems/info-cards/salt-system~1~es.webp';
import infoCardArt_scale_art from '../assets/problems/info-cards/scale~art.webp';
import infoCardArt_scale_art_es from '../assets/problems/info-cards/scale~art~es.webp';
import infoCardArt_shock_choice_art from '../assets/problems/info-cards/shock-choice~art.webp';
import infoCardArt_shock_choice_art_es from '../assets/problems/info-cards/shock-choice~art~es.webp';
import infoCardArt_spa_transfer_art from '../assets/problems/info-cards/spa-transfer~art.webp';
import infoCardArt_spa_transfer_art_es from '../assets/problems/info-cards/spa-transfer~art~es.webp';
import infoCardArt_stabilizer_care_art from '../assets/problems/info-cards/stabilizer-care~art.webp';
import infoCardArt_stabilizer_care_art_es from '../assets/problems/info-cards/stabilizer-care~art~es.webp';
import infoCardArt_stabilizer_test_art from '../assets/problems/info-cards/stabilizer-test~art.webp';
import infoCardArt_stabilizer_test_art_es from '../assets/problems/info-cards/stabilizer-test~art~es.webp';
import infoCardArt_surface_finish_art from '../assets/problems/info-cards/surface-finish~art.webp';
import infoCardArt_surface_finish_art_es from '../assets/problems/info-cards/surface-finish~art~es.webp';
import infoCardArt_surface_foam_art from '../assets/problems/info-cards/surface-foam~art.webp';
import infoCardArt_surface_foam_art_es from '../assets/problems/info-cards/surface-foam~art~es.webp';
import infoCardArt_surface_marks_art from '../assets/problems/info-cards/surface-marks~art.webp';
import infoCardArt_surface_marks_art_es from '../assets/problems/info-cards/surface-marks~art~es.webp';
import infoCardArt_surface_mold_art from '../assets/problems/info-cards/surface-mold~art.webp';
import infoCardArt_surface_mold_art_es from '../assets/problems/info-cards/surface-mold~art~es.webp';
import infoCardArt_surface_peeling_art from '../assets/problems/info-cards/surface-peeling~art.webp';
import infoCardArt_surface_peeling_art_es from '../assets/problems/info-cards/surface-peeling~art~es.webp';
import infoCardArt_surface_repair_art from '../assets/problems/info-cards/surface-repair~art.webp';
import infoCardArt_surface_repair_art_es from '../assets/problems/info-cards/surface-repair~art~es.webp';
import infoCardArt_surface_ring_art from '../assets/problems/info-cards/surface-ring~art.webp';
import infoCardArt_surface_ring_art_es from '../assets/problems/info-cards/surface-ring~art~es.webp';
import infoCardArt_surface_tile_edge_art from '../assets/problems/info-cards/surface-tile-edge~art.webp';
import infoCardArt_surface_tile_edge_art_es from '../assets/problems/info-cards/surface-tile-edge~art~es.webp';
import infoCardArt_test_range_example_art from '../assets/problems/info-cards/test-range-example~art.webp';
import infoCardArt_test_range_example_art_es from '../assets/problems/info-cards/test-range-example~art~es.webp';
import infoCardArt_test_range_art from '../assets/problems/info-cards/test-range~art.webp';
import infoCardArt_test_range_art_es from '../assets/problems/info-cards/test-range~art~es.webp';
import infoCardArt_unknown_surface_art from '../assets/problems/info-cards/unknown-surface~art.webp';
import infoCardArt_unknown_surface_art_es from '../assets/problems/info-cards/unknown-surface~art~es.webp';
import infoCardArt_water_balance_art from '../assets/problems/info-cards/water-balance~art.webp';
import infoCardArt_water_balance_art_es from '../assets/problems/info-cards/water-balance~art~es.webp';
import infoCardArt_water_cloud_location_1 from '../assets/problems/info-cards/water-cloud-location~1.webp';
import infoCardArt_water_cloud_location_1_es from '../assets/problems/info-cards/water-cloud-location~1~es.webp';
import infoCardArt_water_dark_stop_art from '../assets/problems/info-cards/water-dark-stop~art.webp';
import infoCardArt_water_dark_stop_art_es from '../assets/problems/info-cards/water-dark-stop~art~es.webp';
import infoCardArt_water_dead_algae_0 from '../assets/problems/info-cards/water-dead-algae~0.webp';
import infoCardArt_water_dead_algae_0_es from '../assets/problems/info-cards/water-dead-algae~0~es.webp';
import infoCardArt_water_debris_tool_art from '../assets/problems/info-cards/water-debris-tool~art.webp';
import infoCardArt_water_debris_tool_art_es from '../assets/problems/info-cards/water-debris-tool~art~es.webp';
import infoCardArt_water_exchange_plan_art from '../assets/problems/info-cards/water-exchange-plan~art.webp';
import infoCardArt_water_exchange_plan_art_es from '../assets/problems/info-cards/water-exchange-plan~art~es.webp';
import infoCardArt_water_film_source_art from '../assets/problems/info-cards/water-film-source~art.webp';
import infoCardArt_water_film_source_art_es from '../assets/problems/info-cards/water-film-source~art~es.webp';
import infoCardArt_water_growth_return_art from '../assets/problems/info-cards/water-growth-return~art.webp';
import infoCardArt_water_growth_return_art_es from '../assets/problems/info-cards/water-growth-return~art~es.webp';
import infoCardArt_water_label_ingredients_art from '../assets/problems/info-cards/water-label-ingredients~art.webp';
import infoCardArt_water_label_ingredients_art_es from '../assets/problems/info-cards/water-label-ingredients~art~es.webp';
import infoCardArt_water_leaf_or_metal_0 from '../assets/problems/info-cards/water-leaf-or-metal~0.webp';
import infoCardArt_water_leaf_or_metal_0_es from '../assets/problems/info-cards/water-leaf-or-metal~0~es.webp';
import infoCardArt_water_loss_art from '../assets/problems/info-cards/water-loss~art.webp';
import infoCardArt_water_loss_art_es from '../assets/problems/info-cards/water-loss~art~es.webp';
import infoCardArt_water_metal_test_art from '../assets/problems/info-cards/water-metal-test~art.webp';
import infoCardArt_water_metal_test_art_es from '../assets/problems/info-cards/water-metal-test~art~es.webp';
import infoCardArt_water_rain_or_runoff_art from '../assets/problems/info-cards/water-rain-or-runoff~art.webp';
import infoCardArt_water_rain_or_runoff_art_es from '../assets/problems/info-cards/water-rain-or-runoff~art~es.webp';
import infoCardArt_water_repeat_haze_art from '../assets/problems/info-cards/water-repeat-haze~art.webp';
import infoCardArt_water_repeat_haze_art_es from '../assets/problems/info-cards/water-repeat-haze~art~es.webp';
import infoCardArt_water_scale_risk_art from '../assets/problems/info-cards/water-scale-risk~art.webp';
import infoCardArt_water_scale_risk_art_es from '../assets/problems/info-cards/water-scale-risk~art~es.webp';
import infoCardArt_water_tests_art from '../assets/problems/info-cards/water-tests~art.webp';
import infoCardArt_water_tests_art_es from '../assets/problems/info-cards/water-tests~art~es.webp';
import infoCardArt_which_basket_0 from '../assets/problems/info-cards/which-basket~0.webp';
import infoCardArt_which_basket_0_es from '../assets/problems/info-cards/which-basket~0~es.webp';
import infoCardArt_wildlife_help_0 from '../assets/problems/info-cards/wildlife-help~0.webp';
import infoCardArt_wildlife_help_0_es from '../assets/problems/info-cards/wildlife-help~0~es.webp';
import problemDrawingAnimalPool from '../assets/problems/drawings/animalPool.webp';
import problemDrawingAnimalStill from '../assets/problems/drawings/animalStill.webp';
import problemDrawingAnimalStill_alert from '../assets/problems/drawings/animalStill-alert.webp';
import problemDrawingBasket_alert from '../assets/problems/drawings/basket-alert.webp';
import problemDrawingBat from '../assets/problems/drawings/bat.webp';
import problemDrawingBothParticles from '../assets/problems/drawings/bothParticles.webp';
import problemDrawingBottle_wait from '../assets/problems/drawings/bottle-wait.webp';
import problemDrawingBottleCloud from '../assets/problems/drawings/bottleCloud.webp';
import problemDrawingBrownSpot_check from '../assets/problems/drawings/brownSpot-check.webp';
import problemDrawingBrownSpot_cross from '../assets/problems/drawings/brownSpot-cross.webp';
import problemDrawingBrownSpot_repeat from '../assets/problems/drawings/brownSpot-repeat.webp';
import problemDrawingBrushCloud from '../assets/problems/drawings/brushCloud.webp';
import problemDrawingBubbles_alert from '../assets/problems/drawings/bubbles-alert.webp';
import problemDrawingBubbles_repeat from '../assets/problems/drawings/bubbles-repeat.webp';
import problemDrawingBubbles_wait from '../assets/problems/drawings/bubbles-wait.webp';
import problemDrawingBucket_alert from '../assets/problems/drawings/bucket-alert.webp';
import problemDrawingBucket_check from '../assets/problems/drawings/bucket-check.webp';
import problemDrawingBucket_down from '../assets/problems/drawings/bucket-down.webp';
import problemDrawingBucket_equal from '../assets/problems/drawings/bucket-equal.webp';
import problemDrawingBucket_wait from '../assets/problems/drawings/bucket-wait.webp';
import problemDrawingChart_check from '../assets/problems/drawings/chart-check.webp';
import problemDrawingChlorinePair from '../assets/problems/drawings/chlorinePair.webp';
import problemDrawingChlorinePair_check from '../assets/problems/drawings/chlorinePair-check.webp';
import problemDrawingChlorinePair_cross from '../assets/problems/drawings/chlorinePair-cross.webp';
import problemDrawingChlorinePair_down from '../assets/problems/drawings/chlorinePair-down.webp';
import problemDrawingCleanerBag from '../assets/problems/drawings/cleanerBag.webp';
import problemDrawingCleanerBag_alert from '../assets/problems/drawings/cleanerBag-alert.webp';
import problemDrawingCleanerBag_down from '../assets/problems/drawings/cleanerBag-down.webp';
import problemDrawingCleanerBag_up from '../assets/problems/drawings/cleanerBag-up.webp';
import problemDrawingCleanerCordless from '../assets/problems/drawings/cleanerCordless.webp';
import problemDrawingCleanerCoverage from '../assets/problems/drawings/cleanerCoverage.webp';
import problemDrawingCleanerPressure from '../assets/problems/drawings/cleanerPressure.webp';
import problemDrawingCleanerRobot from '../assets/problems/drawings/cleanerRobot.webp';
import problemDrawingCleanerStuck from '../assets/problems/drawings/cleanerStuck.webp';
import problemDrawingCleanerSuction from '../assets/problems/drawings/cleanerSuction.webp';
import problemDrawingCleanerSuction_check from '../assets/problems/drawings/cleanerSuction-check.webp';
import problemDrawingCleanerTangle from '../assets/problems/drawings/cleanerTangle.webp';
import problemDrawingCleanerTangle_alert from '../assets/problems/drawings/cleanerTangle-alert.webp';
import problemDrawingClear_check from '../assets/problems/drawings/clear-check.webp';
import problemDrawingClipboard_check from '../assets/problems/drawings/clipboard-check.webp';
import problemDrawingClipboard_wait from '../assets/problems/drawings/clipboard-wait.webp';
import problemDrawingClock_check from '../assets/problems/drawings/clock-check.webp';
import problemDrawingClock_cross from '../assets/problems/drawings/clock-cross.webp';
import problemDrawingClock_new from '../assets/problems/drawings/clock-new.webp';
import problemDrawingClock_wait from '../assets/problems/drawings/clock-wait.webp';
import problemDrawingContaminatedWater from '../assets/problems/drawings/contaminatedWater.webp';
import problemDrawingControlConnection from '../assets/problems/drawings/controlConnection.webp';
import problemDrawingControlConnection_check from '../assets/problems/drawings/controlConnection-check.webp';
import problemDrawingControlConnection_cross from '../assets/problems/drawings/controlConnection-cross.webp';
import problemDrawingControlMode from '../assets/problems/drawings/controlMode.webp';
import problemDrawingControlMode_alert from '../assets/problems/drawings/controlMode-alert.webp';
import problemDrawingControlMode_check from '../assets/problems/drawings/controlMode-check.webp';
import problemDrawingControlMode_cross from '../assets/problems/drawings/controlMode-cross.webp';
import problemDrawingControlMode_equal from '../assets/problems/drawings/controlMode-equal.webp';
import problemDrawingControlMode_off from '../assets/problems/drawings/controlMode-off.webp';
import problemDrawingControlMode_repeat from '../assets/problems/drawings/controlMode-repeat.webp';
import problemDrawingControlSchedule from '../assets/problems/drawings/controlSchedule.webp';
import problemDrawingControlSchedule_check from '../assets/problems/drawings/controlSchedule-check.webp';
import problemDrawingControlSchedule_cross from '../assets/problems/drawings/controlSchedule-cross.webp';
import problemDrawingControlSchedule_repeat from '../assets/problems/drawings/controlSchedule-repeat.webp';
import problemDrawingControlScreen_alert from '../assets/problems/drawings/controlScreen-alert.webp';
import problemDrawingControlScreen_off from '../assets/problems/drawings/controlScreen-off.webp';
import problemDrawingCopper from '../assets/problems/drawings/copper.webp';
import problemDrawingCopperIron from '../assets/problems/drawings/copperIron.webp';
import problemDrawingCopperIronManganese from '../assets/problems/drawings/copperIronManganese.webp';
import problemDrawingCopperManganese from '../assets/problems/drawings/copperManganese.webp';
import problemDrawingCoverPuddle from '../assets/problems/drawings/coverPuddle.webp';
import problemDrawingDarkSpots from '../assets/problems/drawings/darkSpots.webp';
import problemDrawingDarkSpots_expand from '../assets/problems/drawings/darkSpots-expand.webp';
import problemDrawingDarkSpots_repeat from '../assets/problems/drawings/darkSpots-repeat.webp';
import problemDrawingDeFilter_alert from '../assets/problems/drawings/deFilter-alert.webp';
import problemDrawingDeck from '../assets/problems/drawings/deck.webp';
import problemDrawingDeck_alert from '../assets/problems/drawings/deck-alert.webp';
import problemDrawingDeck_check from '../assets/problems/drawings/deck-check.webp';
import problemDrawingDeckLight from '../assets/problems/drawings/deckLight.webp';
import problemDrawingDepthClear from '../assets/problems/drawings/depthClear.webp';
import problemDrawingDepthHidden from '../assets/problems/drawings/depthHidden.webp';
import problemDrawingDoseExtra from '../assets/problems/drawings/doseExtra.webp';
import problemDrawingDoseMatch from '../assets/problems/drawings/doseMatch.webp';
import problemDrawingDrainDamage from '../assets/problems/drawings/drainDamage.webp';
import problemDrawingElectrical from '../assets/problems/drawings/electrical.webp';
import problemDrawingEntryUnsure from '../assets/problems/drawings/entryUnsure.webp';
import problemDrawingEquipmentLabel_alert from '../assets/problems/drawings/equipmentLabel-alert.webp';
import problemDrawingEquipmentLabel_check from '../assets/problems/drawings/equipmentLabel-check.webp';
import problemDrawingEquipmentLabel_cross from '../assets/problems/drawings/equipmentLabel-cross.webp';
import problemDrawingFarmAnimal from '../assets/problems/drawings/farmAnimal.webp';
import problemDrawingFilmAndJets from '../assets/problems/drawings/filmAndJets.webp';
import problemDrawingFilter_alert from '../assets/problems/drawings/filter-alert.webp';
import problemDrawingFilter_check from '../assets/problems/drawings/filter-check.webp';
import problemDrawingFilter_down from '../assets/problems/drawings/filter-down.webp';
import problemDrawingFilter_repeat from '../assets/problems/drawings/filter-repeat.webp';
import problemDrawingFlood from '../assets/problems/drawings/flood.webp';
import problemDrawingFlood_wait from '../assets/problems/drawings/flood-wait.webp';
import problemDrawingFloodPump from '../assets/problems/drawings/floodPump.webp';
import problemDrawingFloorDirt_alert from '../assets/problems/drawings/floorDirt-alert.webp';
import problemDrawingFloorDirt_expand from '../assets/problems/drawings/floorDirt-expand.webp';
import problemDrawingFuel from '../assets/problems/drawings/fuel.webp';
import problemDrawingFumes from '../assets/problems/drawings/fumes.webp';
import problemDrawingFumes_alert from '../assets/problems/drawings/fumes-alert.webp';
import problemDrawingGasHeaterType from '../assets/problems/drawings/gasHeaterType.webp';
import problemDrawingGasHeaterType_alert from '../assets/problems/drawings/gasHeaterType-alert.webp';
import problemDrawingGauge_alert from '../assets/problems/drawings/gauge-alert.webp';
import problemDrawingGauge_check from '../assets/problems/drawings/gauge-check.webp';
import problemDrawingGauge_cross from '../assets/problems/drawings/gauge-cross.webp';
import problemDrawingGauge_down from '../assets/problems/drawings/gauge-down.webp';
import problemDrawingGauge_up from '../assets/problems/drawings/gauge-up.webp';
import problemDrawingGauge_wait from '../assets/problems/drawings/gauge-wait.webp';
import problemDrawingGreenHaze_repeat from '../assets/problems/drawings/greenHaze-repeat.webp';
import problemDrawingGreenHaze_up from '../assets/problems/drawings/greenHaze-up.webp';
import problemDrawingGreenSpot_new from '../assets/problems/drawings/greenSpot-new.webp';
import problemDrawingGreenSpot_repeat from '../assets/problems/drawings/greenSpot-repeat.webp';
import problemDrawingGrowthPink from '../assets/problems/drawings/growthPink.webp';
import problemDrawingGrowthPollen from '../assets/problems/drawings/growthPollen.webp';
import problemDrawingGrowthPollen_repeat from '../assets/problems/drawings/growthPollen-repeat.webp';
import problemDrawingGrowthWhite from '../assets/problems/drawings/growthWhite.webp';
import problemDrawingGrowthWhite_repeat from '../assets/problems/drawings/growthWhite-repeat.webp';
import problemDrawingHeatPumpType from '../assets/problems/drawings/heatPumpType.webp';
import problemDrawingHeatPumpType_alert from '../assets/problems/drawings/heatPumpType-alert.webp';
import problemDrawingHeatPumpType_check from '../assets/problems/drawings/heatPumpType-check.webp';
import problemDrawingHeatPumpType_down from '../assets/problems/drawings/heatPumpType-down.webp';
import problemDrawingHeatPumpType_repeat from '../assets/problems/drawings/heatPumpType-repeat.webp';
import problemDrawingHeater_alert from '../assets/problems/drawings/heater-alert.webp';
import problemDrawingHeater_check from '../assets/problems/drawings/heater-check.webp';
import problemDrawingHeater_off from '../assets/problems/drawings/heater-off.webp';
import problemDrawingHeater_repeat from '../assets/problems/drawings/heater-repeat.webp';
import problemDrawingHeaterAlert from '../assets/problems/drawings/heaterAlert.webp';
import problemDrawingHeaterCompare from '../assets/problems/drawings/heaterCompare.webp';
import problemDrawingHeaterCompare_alert from '../assets/problems/drawings/heaterCompare-alert.webp';
import problemDrawingHeaterCompare_equal from '../assets/problems/drawings/heaterCompare-equal.webp';
import problemDrawingHeaterPause from '../assets/problems/drawings/heaterPause.webp';
import problemDrawingIron from '../assets/problems/drawings/iron.webp';
import problemDrawingIronManganese from '../assets/problems/drawings/ironManganese.webp';
import problemDrawingJet_alert from '../assets/problems/drawings/jet-alert.webp';
import problemDrawingJet_check from '../assets/problems/drawings/jet-check.webp';
import problemDrawingJet_down from '../assets/problems/drawings/jet-down.webp';
import problemDrawingJetMaterial from '../assets/problems/drawings/jetMaterial.webp';
import problemDrawingJetPumpAir from '../assets/problems/drawings/jetPumpAir.webp';
import problemDrawingJetStopped from '../assets/problems/drawings/jetStopped.webp';
import problemDrawingJetWeak_alert from '../assets/problems/drawings/jetWeak-alert.webp';
import problemDrawingLightTint from '../assets/problems/drawings/lightTint.webp';
import problemDrawingManganese from '../assets/problems/drawings/manganese.webp';
import problemDrawingMilky_new from '../assets/problems/drawings/milky-new.webp';
import problemDrawingMilky_repeat from '../assets/problems/drawings/milky-repeat.webp';
import problemDrawingMuddyWater from '../assets/problems/drawings/muddyWater.webp';
import problemDrawingMuddyWater_alert from '../assets/problems/drawings/muddyWater-alert.webp';
import problemDrawingPaleDust from '../assets/problems/drawings/paleDust.webp';
import problemDrawingPaleDust_alert from '../assets/problems/drawings/paleDust-alert.webp';
import problemDrawingPaleDust_check from '../assets/problems/drawings/paleDust-check.webp';
import problemDrawingPaw from '../assets/problems/drawings/paw.webp';
import problemDrawingPaw_alert from '../assets/problems/drawings/paw-alert.webp';
import problemDrawingPaw_check from '../assets/problems/drawings/paw-check.webp';
import problemDrawingPhone_check from '../assets/problems/drawings/phone-check.webp';
import problemDrawingPhone_cross from '../assets/problems/drawings/phone-cross.webp';
import problemDrawingPhone_new from '../assets/problems/drawings/phone-new.webp';
import problemDrawingPhone_off from '../assets/problems/drawings/phone-off.webp';
import problemDrawingPipe_alert from '../assets/problems/drawings/pipe-alert.webp';
import problemDrawingPipe_check from '../assets/problems/drawings/pipe-check.webp';
import problemDrawingPipe_down from '../assets/problems/drawings/pipe-down.webp';
import problemDrawingPoolIndoor from '../assets/problems/drawings/poolIndoor.webp';
import problemDrawingPoolLighting from '../assets/problems/drawings/poolLighting.webp';
import problemDrawingPoolLighting_alert from '../assets/problems/drawings/poolLighting-alert.webp';
import problemDrawingPoolLighting_check from '../assets/problems/drawings/poolLighting-check.webp';
import problemDrawingPoolLighting_cross from '../assets/problems/drawings/poolLighting-cross.webp';
import problemDrawingPoolLighting_down from '../assets/problems/drawings/poolLighting-down.webp';
import problemDrawingPoolLighting_new from '../assets/problems/drawings/poolLighting-new.webp';
import problemDrawingPoolLighting_off from '../assets/problems/drawings/poolLighting-off.webp';
import problemDrawingPoolSpaHeat from '../assets/problems/drawings/poolSpaHeat.webp';
import problemDrawingPoolSpaHeat_alert from '../assets/problems/drawings/poolSpaHeat-alert.webp';
import problemDrawingPoolSpaHeat_cross from '../assets/problems/drawings/poolSpaHeat-cross.webp';
import problemDrawingProductPair from '../assets/problems/drawings/productPair.webp';
import problemDrawingProductPair_alert from '../assets/problems/drawings/productPair-alert.webp';
import problemDrawingPump_alert from '../assets/problems/drawings/pump-alert.webp';
import problemDrawingPump_check from '../assets/problems/drawings/pump-check.webp';
import problemDrawingPump_down from '../assets/problems/drawings/pump-down.webp';
import problemDrawingPump_equal from '../assets/problems/drawings/pump-equal.webp';
import problemDrawingPump_off from '../assets/problems/drawings/pump-off.webp';
import problemDrawingPump_repeat from '../assets/problems/drawings/pump-repeat.webp';
import problemDrawingPump_wait from '../assets/problems/drawings/pump-wait.webp';
import problemDrawingPumpAir from '../assets/problems/drawings/pumpAir.webp';
import problemDrawingPumpNoise_alert from '../assets/problems/drawings/pumpNoise-alert.webp';
import problemDrawingPumpNoise_off from '../assets/problems/drawings/pumpNoise-off.webp';
import problemDrawingPumpNoise_repeat from '../assets/problems/drawings/pumpNoise-repeat.webp';
import problemDrawingRaccoon from '../assets/problems/drawings/raccoon.webp';
import problemDrawingRainDebris from '../assets/problems/drawings/rainDebris.webp';
import problemDrawingRaisedPool from '../assets/problems/drawings/raisedPool.webp';
import problemDrawingRefill from '../assets/problems/drawings/refill.webp';
import problemDrawingRefill_check from '../assets/problems/drawings/refill-check.webp';
import problemDrawingRefill_off from '../assets/problems/drawings/refill-off.webp';
import problemDrawingRefill_wait from '../assets/problems/drawings/refill-wait.webp';
import problemDrawingRobot_alert from '../assets/problems/drawings/robot-alert.webp';
import problemDrawingRobot_check from '../assets/problems/drawings/robot-check.webp';
import problemDrawingRobot_repeat from '../assets/problems/drawings/robot-repeat.webp';
import problemDrawingRobot_wait from '../assets/problems/drawings/robot-wait.webp';
import problemDrawingRunoff from '../assets/problems/drawings/runoff.webp';
import problemDrawingRustRefill from '../assets/problems/drawings/rustRefill.webp';
import problemDrawingSafetyAlarm from '../assets/problems/drawings/safetyAlarm.webp';
import problemDrawingSafetyAlarm_check from '../assets/problems/drawings/safetyAlarm-check.webp';
import problemDrawingSafetyAlarm_down from '../assets/problems/drawings/safetyAlarm-down.webp';
import problemDrawingSafetyAlarm_off from '../assets/problems/drawings/safetyAlarm-off.webp';
import problemDrawingSafetyCover from '../assets/problems/drawings/safetyCover.webp';
import problemDrawingSafetyCoverAuto from '../assets/problems/drawings/safetyCoverAuto.webp';
import problemDrawingSafetyCoverAuto_alert from '../assets/problems/drawings/safetyCoverAuto-alert.webp';
import problemDrawingSafetyCoverManual from '../assets/problems/drawings/safetyCoverManual.webp';
import problemDrawingSafetyCoverManual_check from '../assets/problems/drawings/safetyCoverManual-check.webp';
import problemDrawingSafetyCoverManual_wait from '../assets/problems/drawings/safetyCoverManual-wait.webp';
import problemDrawingSafetyCoverOther from '../assets/problems/drawings/safetyCoverOther.webp';
import problemDrawingSafetyCoverSolar from '../assets/problems/drawings/safetyCoverSolar.webp';
import problemDrawingSafetyEntry from '../assets/problems/drawings/safetyEntry.webp';
import problemDrawingSafetyEntry_alert from '../assets/problems/drawings/safetyEntry-alert.webp';
import problemDrawingSafetyEntry_check from '../assets/problems/drawings/safetyEntry-check.webp';
import problemDrawingSafetyEntry_off from '../assets/problems/drawings/safetyEntry-off.webp';
import problemDrawingSafetyFence from '../assets/problems/drawings/safetyFence.webp';
import problemDrawingSafetyFence_alert from '../assets/problems/drawings/safetyFence-alert.webp';
import problemDrawingSafetyFence_up from '../assets/problems/drawings/safetyFence-up.webp';
import problemDrawingSafetyGate from '../assets/problems/drawings/safetyGate.webp';
import problemDrawingSafetyGate_check from '../assets/problems/drawings/safetyGate-check.webp';
import problemDrawingSafetyGate_cross from '../assets/problems/drawings/safetyGate-cross.webp';
import problemDrawingSafetyGate_off from '../assets/problems/drawings/safetyGate-off.webp';
import problemDrawingSaltCell_alert from '../assets/problems/drawings/saltCell-alert.webp';
import problemDrawingSaltCell_check from '../assets/problems/drawings/saltCell-check.webp';
import problemDrawingSaltCell_cross from '../assets/problems/drawings/saltCell-cross.webp';
import problemDrawingSaltCell_repeat from '../assets/problems/drawings/saltCell-repeat.webp';
import problemDrawingSaltCell_wait from '../assets/problems/drawings/saltCell-wait.webp';
import problemDrawingSaltCellInspection from '../assets/problems/drawings/saltCellInspection.webp';
import problemDrawingSaltCrystal_check from '../assets/problems/drawings/saltCrystal-check.webp';
import problemDrawingSaltCrystal_down from '../assets/problems/drawings/saltCrystal-down.webp';
import problemDrawingSaltCrystal_up from '../assets/problems/drawings/saltCrystal-up.webp';
import problemDrawingSaltIssueCleared from '../assets/problems/drawings/saltIssueCleared.webp';
import problemDrawingSaltReadingMismatch from '../assets/problems/drawings/saltReadingMismatch.webp';
import problemDrawingSample_alert from '../assets/problems/drawings/sample-alert.webp';
import problemDrawingSample_check from '../assets/problems/drawings/sample-check.webp';
import problemDrawingScale_alert from '../assets/problems/drawings/scale-alert.webp';
import problemDrawingSkimmer_equal from '../assets/problems/drawings/skimmer-equal.webp';
import problemDrawingSlipperyDeck from '../assets/problems/drawings/slipperyDeck.webp';
import problemDrawingSmallAnimals from '../assets/problems/drawings/smallAnimals.webp';
import problemDrawingSolarHeatType from '../assets/problems/drawings/solarHeatType.webp';
import problemDrawingSolarHeatType_alert from '../assets/problems/drawings/solarHeatType-alert.webp';
import problemDrawingSolarHeatType_check from '../assets/problems/drawings/solarHeatType-check.webp';
import problemDrawingSolarHeatType_down from '../assets/problems/drawings/solarHeatType-down.webp';
import problemDrawingSolarHeatType_off from '../assets/problems/drawings/solarHeatType-off.webp';
import problemDrawingSolarHeatType_wait from '../assets/problems/drawings/solarHeatType-wait.webp';
import problemDrawingSolidWaste from '../assets/problems/drawings/solidWaste.webp';
import problemDrawingSolidWaste_alert from '../assets/problems/drawings/solidWaste-alert.webp';
import problemDrawingSpa_down from '../assets/problems/drawings/spa-down.webp';
import problemDrawingSpa_equal from '../assets/problems/drawings/spa-equal.webp';
import problemDrawingSpa_off from '../assets/problems/drawings/spa-off.webp';
import problemDrawingSpa_repeat from '../assets/problems/drawings/spa-repeat.webp';
import problemDrawingSpaLevel from '../assets/problems/drawings/spaLevel.webp';
import problemDrawingSpill from '../assets/problems/drawings/spill.webp';
import problemDrawingSteps_cross from '../assets/problems/drawings/steps-cross.webp';
import problemDrawingSurface_check from '../assets/problems/drawings/surface-check.webp';
import problemDrawingSurface_wait from '../assets/problems/drawings/surface-wait.webp';
import problemDrawingSurfaceAboveBelow from '../assets/problems/drawings/surfaceAboveBelow.webp';
import problemDrawingSurfaceBubbles from '../assets/problems/drawings/surfaceBubbles.webp';
import problemDrawingSurfaceCrack from '../assets/problems/drawings/surfaceCrack.webp';
import problemDrawingSurfaceDebris from '../assets/problems/drawings/surfaceDebris.webp';
import problemDrawingSurfaceDrain from '../assets/problems/drawings/surfaceDrain.webp';
import problemDrawingSurfaceFiberglass from '../assets/problems/drawings/surfaceFiberglass.webp';
import problemDrawingSurfaceFilm from '../assets/problems/drawings/surfaceFilm.webp';
import problemDrawingSurfaceFilm_check from '../assets/problems/drawings/surfaceFilm-check.webp';
import problemDrawingSurfaceFoam from '../assets/problems/drawings/surfaceFoam.webp';
import problemDrawingSurfaceFoam_alert from '../assets/problems/drawings/surfaceFoam-alert.webp';
import problemDrawingSurfaceLid from '../assets/problems/drawings/surfaceLid.webp';
import problemDrawingSurfaceMarks from '../assets/problems/drawings/surfaceMarks.webp';
import problemDrawingSurfaceMarks_check from '../assets/problems/drawings/surfaceMarks-check.webp';
import problemDrawingSurfaceMarks_expand from '../assets/problems/drawings/surfaceMarks-expand.webp';
import problemDrawingSurfaceMarks_small from '../assets/problems/drawings/surfaceMarks-small.webp';
import problemDrawingSurfacePebble from '../assets/problems/drawings/surfacePebble.webp';
import problemDrawingSurfacePeel from '../assets/problems/drawings/surfacePeel.webp';
import problemDrawingSurfacePlaster from '../assets/problems/drawings/surfacePlaster.webp';
import problemDrawingSurfacePlaster_check from '../assets/problems/drawings/surfacePlaster-check.webp';
import problemDrawingSurfacePlaster_new from '../assets/problems/drawings/surfacePlaster-new.webp';
import problemDrawingSurfaceRail from '../assets/problems/drawings/surfaceRail.webp';
import problemDrawingSurfaceTile from '../assets/problems/drawings/surfaceTile.webp';
import problemDrawingSurfaceTile_alert from '../assets/problems/drawings/surfaceTile-alert.webp';
import problemDrawingSurfaceTileClean from '../assets/problems/drawings/surfaceTileClean.webp';
import problemDrawingSurfaceUnknown from '../assets/problems/drawings/surfaceUnknown.webp';
import problemDrawingSurfaceVinyl from '../assets/problems/drawings/surfaceVinyl.webp';
import problemDrawingSurfaceVinyl_alert from '../assets/problems/drawings/surfaceVinyl-alert.webp';
import problemDrawingSuspendedParticles from '../assets/problems/drawings/suspendedParticles.webp';
import problemDrawingTestCh_check from '../assets/problems/drawings/testCh-check.webp';
import problemDrawingTestCh_up from '../assets/problems/drawings/testCh-up.webp';
import problemDrawingTestCl_alert from '../assets/problems/drawings/testCl-alert.webp';
import problemDrawingTestCl_back from '../assets/problems/drawings/testCl-back.webp';
import problemDrawingTestCl_check from '../assets/problems/drawings/testCl-check.webp';
import problemDrawingTestCl_down from '../assets/problems/drawings/testCl-down.webp';
import problemDrawingTestCl_new from '../assets/problems/drawings/testCl-new.webp';
import problemDrawingTestCl_up from '../assets/problems/drawings/testCl-up.webp';
import problemDrawingTestCya_alert from '../assets/problems/drawings/testCya-alert.webp';
import problemDrawingTestCya_check from '../assets/problems/drawings/testCya-check.webp';
import problemDrawingTestCya_up from '../assets/problems/drawings/testCya-up.webp';
import problemDrawingTestMetal_alert from '../assets/problems/drawings/testMetal-alert.webp';
import problemDrawingTestMetal_check from '../assets/problems/drawings/testMetal-check.webp';
import problemDrawingTestMetal_cross from '../assets/problems/drawings/testMetal-cross.webp';
import problemDrawingTestPair_alert from '../assets/problems/drawings/testPair-alert.webp';
import problemDrawingTestPair_check from '../assets/problems/drawings/testPair-check.webp';
import problemDrawingTestPo_down from '../assets/problems/drawings/testPo-down.webp';
import problemDrawingTestTa_up from '../assets/problems/drawings/testTa-up.webp';
import problemDrawingThermometer_alert from '../assets/problems/drawings/thermometer-alert.webp';
import problemDrawingThermometer_check from '../assets/problems/drawings/thermometer-check.webp';
import problemDrawingThermometer_equal from '../assets/problems/drawings/thermometer-equal.webp';
import problemDrawingThermometer_up from '../assets/problems/drawings/thermometer-up.webp';
import problemDrawingTintBoth from '../assets/problems/drawings/tintBoth.webp';
import problemDrawingTinted from '../assets/problems/drawings/tinted.webp';
import problemDrawingTinted_alert from '../assets/problems/drawings/tinted-alert.webp';
import problemDrawingUnsafeAccess from '../assets/problems/drawings/unsafeAccess.webp';
import problemDrawingWasteTanker from '../assets/problems/drawings/wasteTanker.webp';
import problemDrawingWildlifeAlive from '../assets/problems/drawings/wildlifeAlive.webp';
import problemDrawingWildlifeAlive_alert from '../assets/problems/drawings/wildlifeAlive-alert.webp';
import problemDrawingWildlifeAustralia from '../assets/problems/drawings/wildlifeAustralia.webp';
import problemDrawingWildlifeBirdDroppings from '../assets/problems/drawings/wildlifeBirdDroppings.webp';
import problemDrawingWildlifeFrance from '../assets/problems/drawings/wildlifeFrance.webp';
import problemDrawingWildlifeGator from '../assets/problems/drawings/wildlifeGator.webp';
import problemDrawingWildlifeGlobe from '../assets/problems/drawings/wildlifeGlobe.webp';
import problemDrawingWildlifeGone from '../assets/problems/drawings/wildlifeGone.webp';
import problemDrawingWildlifeIguana from '../assets/problems/drawings/wildlifeIguana.webp';
import problemDrawingWildlifeMissing from '../assets/problems/drawings/wildlifeMissing.webp';
import problemDrawingWildlifeRaccoon from '../assets/problems/drawings/wildlifeRaccoon.webp';
import problemDrawingWildlifeSnake from '../assets/problems/drawings/wildlifeSnake.webp';
import problemDrawingWildlifeSpain from '../assets/problems/drawings/wildlifeSpain.webp';
import problemDrawingWildlifeStill from '../assets/problems/drawings/wildlifeStill.webp';
import problemDrawingWildlifeTrapped from '../assets/problems/drawings/wildlifeTrapped.webp';
import problemDrawingWildlifeUSA from '../assets/problems/drawings/wildlifeUSA.webp';
import problemDrawingWildlifeUnknown from '../assets/problems/drawings/wildlifeUnknown.webp';
import problemDrawingWildlifeVarious from '../assets/problems/drawings/wildlifeVarious.webp';
import problemDrawingYardRunoff from '../assets/problems/drawings/yardRunoff.webp';

// ─── Exports ─────────────────────────────────────────────────────────────────

export const graphics = {
    poolPalLogo,
    poolPalLogoDarkBg,
    poolPalLogoLightBg,
    poolCardWave,
    testKitCardGraphic,
    checklistSuccess,
    completionRing,
    emptyStatePool,
    weeklyReminderIcon,
    poolTonicWelcomeBackground,
    poolTonicGradient,
    poolTonicButtonGradient,
    poolTonicLogo,
    poolTonicFeatureTest,
    poolTonicFeatureFix,
    poolTonicFeatureEnjoy,
    poolTonicRemedy,
    poolTonicTrustShield,
    poolTonicStars,
    poolTonicWave,
} as const;

export const brandAssets = {
    logoFull: poolTonicLogoFullLight,
    /** The round wave mark from the PoolTonic logo. */
    mark: askPoolTonicMark,
} as const;

/** Ask PoolTonic chat. */
export const askImages = {
    /** The round wave mark from the PoolTonic logo: the assistant's avatar. */
    mark: askPoolTonicMark,
} as const;

export const chemistryIcons = {
    freeChlorine: chemistryFreeChlorine,
    totalChlorine: chemistryTotalChlorine,
    combinedChlorine: chemistryCombinedChlorine,
    bromine: chemistryBromine,
    ph: chemistryPh,
    totalAlkalinity: chemistryTotalAlkalinity,
    calciumHardness: chemistryCalciumHardness,
    cyanuricAcid: chemistryCyanuricAcid,
    salt: chemistrySalt,
    totalHardness: chemistryTotalHardness,
    phosphates: chemistryPhosphates,
    tds: chemistryTds,
    iron: chemistryIron,
    copper: chemistryCopper,
} as const;

export const icons = {
    aiChat: iconAiChat,
    arrowRight: iconArrowRight,
    backArrow: iconBackArrow,
    bell: iconBell,
    calendar: iconCalendar,
    camera: iconCamera,
    checkboxChecked: iconCheckboxChecked,
    checklist: iconChecklist,
    checkmark: iconCheckmark,
    circleCheck: iconCircleCheck,
    dashboard: iconDashboard,
    filter: iconFilter,
    info: poolTonicCheckInfo,
    learn: iconLearn,
    lock: iconLock,
    pool: iconPool,
    profile: iconProfile,
    pump: iconPump,
    radioEmpty: iconRadioEmpty,
    radioSelected: iconRadioSelected,
    readings: iconReadings,
    salt: iconSalt,
    testStrip: iconTestStrip,
    upload: iconUpload,
    warning: iconWarning,
    waterDrop: iconWaterDrop,
    selectedCheckBadge,
    unselectedRadioIndicator,
} as const;

/**
 * Pool Basics screen images.
 * Keys for poolType and environment match the stored pool values:
 *   Chlorine | Saltwater | Bromine | Other
 *   Outdoor | Screened | Covered | Indoor
 */
export const poolBasicsImages = {
    poolType: {
        Chlorine: poolTypeChlorine,
        Saltwater: poolTypeSaltwater,
        Bromine: poolTypeBromine,
        Other: poolTypeUnknown,
    },
    environment: {
        Outdoor: poolEnvOutdoor,
        Screened: poolEnvScreened,
        Covered: poolEnvCovered,
        Indoor: poolEnvIndoor,
    },
    screened: {
        Screened: poolScreenedYes,
        Unscreened: poolScreenedNo,
    },
    use: {
        Family: poolUseFamily,
        VacationHome: poolUseVacationHome,
        ShortTermRental: poolUseShortTermRental,
    },
    hotTub: {
        Yes: poolHotTubYes,
        No: poolHotTubNo,
        Attached: poolSpaAttached,
        Detached: poolSpaDetached,
    },
} as const;

/**
 * Pool Condition screen images.
 * Keys match the Supabase DB enum values exactly:
 *   CRYSTAL_CLEAR | A_LITTLE_CLOUDY | GREEN | VERY_GREEN_OR_DARK | NOT_SURE
 */
export const poolConditionImages = {
    CRYSTAL_CLEAR: poolConditionCrystalClear,
    A_LITTLE_CLOUDY: poolConditionALittleCloudy,
    GREEN: poolConditionGreen,
    VERY_GREEN_OR_DARK: poolConditionVeryGreenOrDark,
    NOT_SURE: poolConditionNotSure,
} as const;

/**
 * Equipment Basics screen images.
 * Keys match the FilterType / PumpType values exactly:
 *   filter: Sand | Cartridge | DE
 *   pump:   Single | Dual | Variable
 */
export const equipmentImages = {
    filter: {
        Sand: filterSand,
        Cartridge: filterCartridge,
        DE: filterDe,
    },
    pump: {
        Single: pumpSingleSpeed,
        Dual: pumpDualSpeed,
        Variable: pumpVariableSpeed,
    },
} as const;

/**
 * Selectable Equipment Basics cards use this PoolTonic artwork.
 * See Examples uses `equipmentImages` above.
 */
export const equipmentChoiceImages = {
    filter: {
        Sand: equipmentChoiceSand,
        Cartridge: equipmentChoiceCartridge,
        DE: equipmentChoiceDe,
    },
    pump: {
        Single: equipmentChoiceSingle,
        Dual: equipmentChoiceDual,
        Variable: equipmentChoiceVariable,
    },
} as const;

/**
 * Pool Surface Type screen images.
 * Keys match the SurfaceType values exactly.
 */
export const poolSurfaceImages = {
    Plaster: surfacePlaster,
    Pebble: surfacePebble,
    Vinyl: surfaceVinyl,
    Fiberglass: surfaceFiberglass,
    Tile: surfaceTile,
    Quartz: surfaceQuartz,
    PaintedConcrete: surfacePaintedConcrete,
    SmoothStoneGlassBead: surfaceSmoothStoneGlassBead,
    ReinforcedPvcMembrane: surfaceReinforcedPvcMembrane,
    StainlessSteel: surfaceStainlessSteel,
    Copper: surfaceCopper,
    VinylLiner: surfaceVinylLiner,
    OtherCustomSurface: surfaceOtherCustom,
    NotSure: surfaceNotSure,
} as const;

/**
 * Cleaning Setup screen images.
 * Keys match the CleaningType values exactly:
 *   Robotic | SuctionSide | PressureSide | ManualVacuum | NoVacuum | NotSure
 */
export const cleaningSetupImages = {
    Robotic: cleaningRobotic,
    SuctionSide: cleaningSuctionSide,
    PressureSide: cleaningPressureSide,
    ManualVacuum: cleaningManualVacuum,
    NoVacuum: cleaningNoVacuum,
    NotSure: cleaningNotSure,
} as const;

/**
 * Test Readings screen images.
 * Keys match the TestReadingsMethod values exactly:
 *   Readings | Photo | None
 */
export const testReadingsImages = {
    Readings: testReadingsResultsIcon,
    Photo: testReadingsPhotoIcon,
    None: testReadingsNoneIcon,
} as const;

export const testReadingsGraphics = {
    infoIcon: poolTonicCheckInfo,
    stripPhoto: testReadingsStripPhoto,
    backyardPhoto: testReadingsBackyardPhoto,
} as const;

/**
 * Choose Test Method screen images.
 */
export const chooseTestMethodImages = {
    strip: poolTonicCheckStrip,
    flask: chooseTestMethodFlask,
    results: poolTonicCheckResults,
    magnifyingGlass: poolTonicCheckVisibleProblem,
    settings: chooseTestMethodSettings,
    info: poolTonicCheckInfo,
    hero: dashboardPoolIllustration,
} as const;

/**
 * Bottle photos for catalog strips.
 * Keys are `${product_brand}|${product_model}` after whitespace is collapsed,
 * matching `toBrands` in data/testStripBrands.ts. Unknown / custom strips
 * fall back to `icons.testStrip`.
 */
export const testStripProductImages = {
    'AquaChek|7-in-1': aquachek7in1,
    'HTH|6-Way Test Strips': hth6Way,
    'Clorox|A-E five-level reference chart': cloroxPoolSpa,
    'JNW|Version 1.0 (11-2025) 7 in 1': jnwPoolAndSpa,
    'JNW|Version 1.0 (11-2025) Hot Tub & Spa': jnwHotTubSpa,
    'EasyTest|9 in 1': easyTest9in1,
    'kimbist|Attached reference chart': kimbistStrips,
    'Bliss Pool|150-strip reference chart; promotional badge omitted': blissPoolStrips,
    'Runbo|Attached reference chart': runboStrips,
} as const;

export const poolSizeGraphics = {
    reminderShield,
    infoIcon: poolTonicCheckInfo,
    tipsIcon: poolTonicTipsIcon,
    measurementsKnown: poolTonicMeasurementsKnown,
    helpEstimate: poolTonicHelp,
    shapeRectangle: poolTonicShapeRectangle,
    shapeRound: poolTonicShapeCircle,
    shapeOval: poolTonicShapeOval,
    shapeFreeform: poolTonicShapeKidney,
} as const;

/**
 * Onboarding completion screen images.
 */
export const onboardingCompleteImages = {
    background: onboardingCompleteBackground,
    knowWhatToDo: onboardingKnowWhatToDo,
    catchProblems: onboardingCatchProblems,
    keepWaterSafe: onboardingKeepWaterSafe,
    rightProducts: onboardingRightProducts,
    weeklyCare: onboardingWeeklyCare,
    info: poolTonicCheckInfo,
    // waterDrop: poolProfileWaterDrop,
    // testTube: poolProfileTestTube,
    // photo: poolProfilePhoto,
    // calculator: poolProfileCalculator,
    // star: poolProfileStar,
} as const;

/**
 * Dashboard screen images.
 */
export const dashboardImages = {
    helloEmoji: dashboardHelloEmoji,
    notificationBell: poolTonicNotificationBell,
    notificationBellUnread: poolTonicNotificationBellUnread,
    legacyNotificationBell: dashboardNotificationBell,
    poolIllustration: dashboardPoolIllustration,
    greenCheckIcon: dashboardGreenCheckIcon,
    smallInfoIcon: dashboardSmallInfoIcon,
    starBadge: dashboardStarBadge,
    testingKitGraphic: dashboardTestingKitGraphic,
    chevronRight: dashboardChevronRight,
    profileIcon: poolTonicUserIcon,
    legacyProfileIcon: dashboardProfileIcon,
    nextStepIcon: dashboardNextStepIcon,
    checklistIcon: dashboardChecklistIcon,
    readingsIcon: dashboardReadingsIcon,
    uploadPhotoIcon: dashboardUploadPhotoIcon,
    askPoolwiseIcon: dashboardAskPoolwiseIcon,
    learnIcon: dashboardLearnIcon,
    solveProblems: poolTonicSolveProblems,
    learn: poolTonicLearn,
    askPoolTonic: poolTonicAskPoolTonic,
} as const;

/**
 * Bottom tab bar icons.
 */
export const navImages = {
    home: { active: poolTonicNavHomeSelected, inactive: poolTonicNavHome },
    pool: { active: poolTonicNavPoolSelected, inactive: poolTonicNavPool },
    shop: { active: poolTonicNavShopSelected, inactive: poolTonicNavShop },
    checklist: { active: poolTonicNavChecklistSelected, inactive: poolTonicNavChecklist },
    readings: { active: poolTonicNavReadingsSelected, inactive: poolTonicNavReadings },
    learn: { active: navLearnActive, inactive: navLearnInactive },
} as const;

/**
 * Pool tab review-screen images.
 */
export const poolTabImages = {
    basicsHero: poolBasicsHero,
} as const;

/**
 * Shop tab product and category images.
 * Reuses existing pool-product artwork so the shop UI looks real before
 * dedicated product photography exists.
 */
export const shopImages = {
    // Test kits
    aquachek: aquachek7in1,
    hth: hth6Way,
    jnw: jnwPoolAndSpa,
    easyTest: easyTest9in1,
    // Balancers
    ph: chemistryPh,
    alkalinity: chemistryTotalAlkalinity,
    hardness: chemistryCalciumHardness,
    phosphates: chemistryPhosphates,
    // Sanitizers
    chlorine: chemistryFreeChlorine,
    salt: chemistrySalt,
    stabilizer: chemistryCyanuricAcid,
    bromine: chemistryBromine,
    // Cleaners
    robotic: cleaningRobotic,
    pressureSide: cleaningPressureSide,
    suctionSide: cleaningSuctionSide,
    manualVacuum: cleaningManualVacuum,
    // Pumps
    variablePump: equipmentChoiceVariable,
    dualPump: equipmentChoiceDual,
    singlePump: equipmentChoiceSingle,
    // Filters
    cartridgeFilter: equipmentChoiceCartridge,
    sandFilter: equipmentChoiceSand,
    deFilter: equipmentChoiceDe,
    // Category tiles that had no better match
    totalChlorine: chemistryTotalChlorine,
    tools: cleaningNoVacuum,
    cover: poolEnvCovered,
    outdoor: poolEnvOutdoor,
    // Shared placeholder shown on every product until real photos exist
    placeholder: poolConditionCrystalClear,
} as const;

/** Convenience alias — use `graphics` or `icons` directly for clarity */
export const images = {
    ...graphics,
} as const;

/**
 * Shop product photos, keyed by product name with "/" removed (same as the file name).
 * Products without a photo are not listed here and use shopImages.placeholder.
 */
export const productImages: Record<string, ImageSourcePropType> = {
    "162-Piece 7-Way PoolSpa Test Strips": productImage001,
    "17-inch Nylon Pool Wall Brush": productImage002,
    "18-inch Curved-End Pool Brush (greenblack)": productImage003,
    "AIPER EcoSurfer S2 Solar Surface Skimmer": productImage004,
    "Aqua Joe Pool & Spa Salt, 40 lb": productImage005,
    "AquaChek Salt White Test Strip Titrators, 10 ct": productImage006,
    "AquaChek Silver 7-Way Test Strips (100)": productImage007,
    "AquaChek Yellow 4-Way Test Strips (50)": productImage008,
    "AquaDoc Phosphate Remover, 32 oz": productImage009,
    "AQUASALT Pool & Spa Salt, 40 lb": productImage010,
    "ARM & Hammer Clear Balance pH Maintenance Tabs (24)": productImage011,
    "Betta SE Plus Dual-Charging Solar Surface Skimmer": productImage012,
    "Betta SE Solar Robotic Surface Skimmer": productImage013,
    "BioGuard Chem Out ChlorineBromine Neutralizer, 2 lb": productImage014,
    "Clorox Pool&Spa Algaecide and Clarifier (128 oz)": productImage015,
    "Clorox Pool&Spa Alkalinity Increaser, 5 lb": productImage016,
    "Clorox Pool&Spa Calcium Hardness Increaser, 4 lb": productImage017,
    "Clorox Pool&Spa Chlorine Stabilizer (4 lb)": productImage018,
    "Clorox Pool&Spa ClearPHOS, 1 quart": productImage019,
    "Clorox Pool&Spa Crazy Clarifier (128 oz)": productImage020,
    "Clorox Pool&Spa My Pool Care Assistant Test Strips (50)": productImage021,
    "Clorox Pool&Spa pH Down, 5 lb": productImage022,
    "Clorox Pool&Spa pH Up (4 lb)": productImage023,
    "Clorox Pool&Spa Scale, Metal & Stain Control, 32 oz": productImage024,
    "Clorox Pool&Spa Shock Clear (6 pack)": productImage025,
    "Clorox Pool&Spa Shock XTRABLUE Plus (12 pack)": productImage026,
    "Clorox Pool&Spa Shock XTRABLUE Plus (6 pack)": productImage027,
    "Clorox Pool&Spa Sink to Clear Flocculant (1 qt)": productImage028,
    "Clorox Pool&Spa Spa Bromine Tablets, 1.5 lb": productImage029,
    "Clorox Pool&Spa Super Water Clarifier (1 qt)": productImage030,
    "Clorox Pool&Spa Swimming Pool Algaecide and Clarifier": productImage031,
    "Clorox Pool&Spa XTRABLUE 3-inch Chlorinating Tablets (25 lb)": productImage032,
    "Clorox Pool&Spa XTRABLUE 3-inch Chlorinating Tablets (35 lb)": productImage033,
    "Clorox Pool&Spa XTRABLUE 3-inch Chlorinating Tabs (5 lb)": productImage034,
    "Coopache Skimmer Socks (30 pack)": productImage035,
    "CuLator Metal Eliminator PowerPak 1.0": productImage036,
    "Dolphin Nautilus CC Plus (standard)": productImage037,
    "Dolphin Nautilus CC Robotic Pool Cleaner": productImage038,
    "EASYTEST 7-Way Pool Test Strips (150)": productImage039,
    "ENHULK PC15 Wide-Head Rechargeable Pool Vacuum": productImage040,
    "Floating Turtle Easy-Read Pool Thermometer": productImage041,
    "GLB Super Blue Clarifier (64 oz)": productImage042,
    "Hofun 5-in-1 Salt, pH, TDS, EC and Temperature Meter": productImage043,
    "HTH 1-inch Chlorine Tabs with Clarifier (1.5 lb)": productImage044,
    "HTH 3-inch Chlorine Tabs Advanced (5 lb)": productImage045,
    "HTH 42047 Pool Care 1-inch Chlorine Tabs (5 lb)": productImage046,
    "HTH 52025 Cal-Hypo Pool Shock (12 x 13.3 oz)": productImage047,
    "HTH 52040B Pool Shock Ultra Cal-Hypo (6 pack)": productImage048,
    "HTH Alkalinity Up, 5 lb": productImage049,
    "HTH Calcium Hardness Up, 4 lb": productImage050,
    "HTH Clarifier Advanced": productImage051,
    "HTH Metal, Stain & Scale Control, 32 oz": productImage052,
    "HTH Pool Algaecide Super Algae Guard 60": productImage053,
    "HTH Pool Care pH Down, 5 lb": productImage054,
    "HTH Shock Advanced Cal-Hypo (12 x 1 lb)": productImage055,
    "HTH Shock Advanced Cal-Hypo (6 pack)": productImage056,
    "HTH Swimming Pool Care Algae Guard Ultra": productImage057,
    "In The Swim 1-Inch Bromine Plus Tablets, 3.5 lb": productImage058,
    "In The Swim 3-inch Chlorine Tablets 25 lb + Cal-Hypo Shock (12 x 1 lb)": productImage059,
    "In The Swim 3-inch Chlorine Tablets 50 lb + 35,000-Gallon Opening Kit": productImage060,
    "In The Swim 3-inch Chlorine Tablets 50 lb + Cal-Hypo Shock (24 x 1 lb)": productImage061,
    "In The Swim 3-inch Stabilized Chlorine Tabs (10 lb)": productImage062,
    "In The Swim 3-inch Stabilized Chlorine Tabs (25 lb)": productImage063,
    "In The Swim 3-inch Stabilized Chlorine Tabs (5 lb)": productImage064,
    "In The Swim 3-inch Stabilized Chlorine Tabs (50 lb)": productImage065,
    "In The Swim Alkalinity Increaser, 25 lb": productImage066,
    "In The Swim Cal-Hypo Pool Shock 68% (12 x 1 lb)": productImage067,
    "In The Swim Calcium Hardness Increaser, 45 lb": productImage068,
    "In The Swim pH Reducer, 30 lb": productImage069,
    "INTEX 10 ft Round Easy Set Pool Cover": productImage070,
    "INTEX 2,100 GPH Krystal Clear Sand Filter Pump": productImage071,
    "INTEX 2,800 GPH Krystal Clear Sand Filter Pump": productImage072,
    "INTEX 28021E 10 ft Easy Set Pool Cover": productImage073,
    "INTEX 3,000 GPH Krystal Clear Sand Filter Pump": productImage074,
    "INTEX C1000 Cartridge Filter Pump (1000 GPH)": productImage075,
    "JNW 7-in-1 Pool Test Strips (100)": productImage076,
    "JNW 7-in-1 Pool Test Strips (150)": productImage077,
    "KOKIDO Rechargeable Handheld Pool Vacuum + Pole": productImage078,
    "Leisure Time Spa Bromine Tablets, 2.2 lb": productImage079,
    "Lime Pool 7-Way PoolSpa Test Strips (100)": productImage080,
    "Morton Professional's Choice Pool Salt, 40 lb": productImage081,
    "Natural Chemistry PHOSfree, 3 L": productImage082,
    "Pool Filter  Skimmer Socks (50 pack)": productImage083,
    "Poolmaster 5-inch Stainless Steel Algae Detail Brush": productImage084,
    "PoolMr Rechargeable Handheld Pool Vacuum": productImage085,
    "PoolSpa Chlorine and pH 2-Way Test Kit": productImage086,
    "Poolvio Brush + Pole + Skimmer Kit": productImage087,
    "POOLWHALE Leaf Skimmer Net with Adjustable Pole": productImage088,
    "POOLWHALE Professional Deep Leaf Skimmer Net": productImage089,
    "Sepetrel 17.5-inch Reinforced Pool Brush": productImage090,
    "Sepetrel Deluxe Above-Ground Cleaning Kit": productImage091,
    "Sepetrel Heavy-Duty Flat Leaf Skimmer Net": productImage092,
    "Sepetrel Round Pool Brush with Aluminum Back": productImage093,
    "Sun2Solar Blue 24 ft Round Solar Cover (12 mil)": productImage094,
    "Sunnyglade Heavy-Duty Fine Mesh Leaf Rake": productImage095,
    "Superior Pump 91250 14 HP Submersible Utility Pump": productImage096,
    "TABIT 3-inch Chlorinating Tabs (25 lb)": productImage097,
    "Taylor K-1004 DPD PoolSpa Test Kit (includes bromine)": productImage098,
    "Taylor K-1766 Saltwater Chloride Drop Test": productImage099,
    "Taylor K-2006 FAS-DPD Complete Pool Test Kit": productImage100,
    "TempPro Wireless Digital Floating Pool Thermometer": productImage101,
    "U.S. Pool Supply 5 ft Leaf Skimmer Net with Pole": productImage102,
    "Xtremeclear 3-inch Tri-Chlor Tabs (5 lb)": productImage103,
    "XY-WQ Floating Turtle Pool Thermometer": productImage104,
};

/**
 * Learn tab chapter icons, keyed by chapter id from the curriculum (C01–C12).
 */
export const learnChapterImages: Record<string, ImageSourcePropType> = {
    C01: learnChapter01,
    C02: learnChapter02,
    C03: learnChapter03,
    C04: learnChapter04,
    C05: learnChapter05,
    C06: learnChapter06,
    C07: learnChapter07,
    C08: learnChapter08,
    C09: learnChapter09,
    C10: learnChapter10,
    C11: learnChapter11,
    C12: learnChapter12,
};

/**
 * Learn tab lesson card diagrams, keyed by the illustration `kind`
 * used in the curriculum (same as the file name).
 */
export const learnDiagramImages: Record<string, ImageSourcePropType> = {
    basket: learnDiagramBasket,
    bell: learnDiagramBell,
    book: learnDiagramBook,
    bottle: learnDiagramBottle,
    brownSpot: learnDiagramBrownSpot,
    brush: learnDiagramBrush,
    bubbles: learnDiagramBubbles,
    bucket: learnDiagramBucket,
    calendar: learnDiagramCalendar,
    camera: learnDiagramCamera,
    cartridge: learnDiagramCartridge,
    chart: learnDiagramChart,
    clear: learnDiagramClear,
    clipboard: learnDiagramClipboard,
    clock: learnDiagramClock,
    cold: learnDiagramCold,
    deFilter: learnDiagramDeFilter,
    depth: learnDiagramDepth,
    equipmentLabel: learnDiagramEquipmentLabel,
    eye: learnDiagramEye,
    filter: learnDiagramFilter,
    floorDirt: learnDiagramFloorDirt,
    flowLoop: learnDiagramFlowLoop,
    foam: learnDiagramFoam,
    gauge: learnDiagramGauge,
    granules: learnDiagramGranules,
    green: learnDiagramGreen,
    greenHaze: learnDiagramGreenHaze,
    greenSpot: learnDiagramGreenSpot,
    haze: learnDiagramHaze,
    heater: learnDiagramHeater,
    jet: learnDiagramJet,
    jetWeak: learnDiagramJetWeak,
    leak: learnDiagramLeak,
    leaves: learnDiagramLeaves,
    lock: learnDiagramLock,
    measure: learnDiagramMeasure,
    milky: learnDiagramMilky,
    net: learnDiagramNet,
    odor: learnDiagramOdor,
    phHigh: learnDiagramPhHigh,
    phLow: learnDiagramPhLow,
    phScale: learnDiagramPhScale,
    phone: learnDiagramPhone,
    pipe: learnDiagramPipe,
    puddle: learnDiagramPuddle,
    pump: learnDiagramPump,
    pumpNoise: learnDiagramPumpNoise,
    rain: learnDiagramRain,
    repeat: learnDiagramRepeat,
    review: learnDiagramReview,
    robot: learnDiagramRobot,
    saltCell: learnDiagramSaltCell,
    saltCrystal: learnDiagramSaltCrystal,
    sample: learnDiagramSample,
    sampleSpot: learnDiagramSampleSpot,
    sandFilter: learnDiagramSandFilter,
    scale: learnDiagramScale,
    shapes: learnDiagramShapes,
    shield: learnDiagramShield,
    skimmer: learnDiagramSkimmer,
    skimmerHigh: learnDiagramSkimmerHigh,
    skimmerLow: learnDiagramSkimmerLow,
    spa: learnDiagramSpa,
    stains: learnDiagramStains,
    steps: learnDiagramSteps,
    strip: learnDiagramStrip,
    sun: learnDiagramSun,
    surface: learnDiagramSurface,
    swimmers: learnDiagramSwimmers,
    tablet: learnDiagramTablet,
    testBr: learnDiagramTestBr,
    testCc: learnDiagramTestCc,
    testCh: learnDiagramTestCh,
    testCl: learnDiagramTestCl,
    testCya: learnDiagramTestCya,
    testLow: learnDiagramTestLow,
    testMetal: learnDiagramTestMetal,
    testPair: learnDiagramTestPair,
    testPh: learnDiagramTestPh,
    testPo: learnDiagramTestPo,
    testTa: learnDiagramTestTa,
    testTc: learnDiagramTestTc,
    testTds: learnDiagramTestTds,
    vacuum: learnDiagramVacuum,
    wind: learnDiagramWind,
};

/**
 * Solve Visible Problems answer images, keyed by the sibling file path
 * without extension (for example 'problem-photos/clear-green').
 * `unknown` is the question mark shown when an answer has no image file.
 */
export const problemImages: Record<string, ImageSourcePropType> = {
    'problem-entry/photo-clear': problemEntryPhotoClear,
    'problem-entry/photo-cloudy': problemEntryPhotoCloudy,
    'problem-entry/photo-green': problemEntryPhotoGreen,
    'problem-entry/photo-dark': problemEntryPhotoDark,
    'problem-entry/photo-brown': problemEntryPhotoBrown,
    'problem-entry/photo-violet': problemEntryPhotoViolet,
    'problem-entry/photo-foam': problemEntryPhotoFoam,
    'problem-entry/cloudy': problemEntryCloudy,
    'problem-photos/algae-black-spots': problemPhotoAlgaeBlackSpots,
    'problem-photos/algae-green-growth': problemPhotoAlgaeGreenGrowth,
    'problem-photos/algae-green-no-patches': problemPhotoAlgaeGreenNoPatches,
    'problem-photos/algae-mustard-dust': problemPhotoAlgaeMustardDust,
    'problem-photos/clear-green': problemPhotoClearGreen,
    'problem-photos/cloudy-green-floating-pollen': problemPhotoCloudyGreenFloatingPollen,
    'problem-photos/cloudy-green-pink-film': problemPhotoCloudyGreenPinkFilm,
    'problem-photos/cloudy-green': problemPhotoCloudyGreen,
    'problem-photos/container-context': problemPhotoContainerContext,
    'problem-photos/dark-leaves': problemPhotoDarkLeaves,
    'problem-photos/dark-refill': problemPhotoDarkRefill,
    'problem-photos/dark-soil': problemPhotoDarkSoil,
    'problem-photos/dark-tint': problemPhotoDarkTint,
    'problem-photos/equipment-dry': problemPhotoEquipmentDry,
    'problem-photos/equipment-flooded': problemPhotoEquipmentFlooded,
    'problem-photos/green-debris': problemPhotoGreenDebris,
    'problem-photos/green-settling': problemPhotoGreenSettling,
    'problem-photos/iron-water': problemPhotoIronWater,
    'problem-photos/localized-cloud': problemPhotoLocalizedCloud,
    'problem-photos/milky-pale-dust': problemPhotoMilkyPaleDust,
    'problem-photos/milky-product-grains': problemPhotoMilkyProductGrains,
    'problem-photos/milky-surface-buildup': problemPhotoMilkySurfaceBuildup,
    'problem-photos/plant-leaves': problemPhotoPlantLeaves,
    'problem-photos/plant-metal-stain': problemPhotoPlantMetalStain,
    'problem-photos/plant-refill': problemPhotoPlantRefill,
    'problem-photos/plant-soil': problemPhotoPlantSoil,
    'problem-photos/purple-water': problemPhotoPurpleWater,
    'problem-photos/sample-bubbles': problemPhotoSampleBubbles,
    'problem-photos/sample-debris': problemPhotoSampleDebris,
    'problem-photos/sample-uniform': problemPhotoSampleUniform,
    'problem-photos/separate-products': problemPhotoSeparateProducts,
    'problem-photos/white-flakes': problemPhotoWhiteFlakes,
    'pump-troubleshooting/clue-basket': problemPumpCheckClueBasket,
    'pump-troubleshooting/clue-bubbles': problemPumpCheckClueBubbles,
    'pump-troubleshooting/clue-none': problemPumpCheckClueNone,
    'pump-troubleshooting/clue-return': problemPumpCheckClueReturn,
    'pump-troubleshooting/clue-skimmer': problemPumpCheckClueSkimmer,
    'pump-troubleshooting/clue-valve': problemPumpCheckClueValve,
    'pump-troubleshooting/symptom-grinding': problemPumpCheckSymptomGrinding,
    'pump-troubleshooting/symptom-heat': problemPumpCheckSymptomHeat,
    'pump-troubleshooting/symptom-stop': problemPumpCheckSymptomStop,
    'pump-troubleshooting/symptom-trip': problemPumpCheckSymptomTrip,
    'pump-visuals/pump-fault': problemPumpPumpFault,
    'pump-visuals/pump-normal-cycle': problemPumpPumpNormalCycle,
    'pump-visuals/pump-off': problemPumpPumpOff,
    'pump-visuals/pump-prime': problemPumpPumpPrime,
    'pump-visuals/pump-running': problemPumpPumpRunning,
    'pump-visuals/pump-unknown': problemPumpPumpUnknown,
    'troubleshooting-art/chemical-contact-correct': problemArtChemicalContactCorrect,
    'troubleshooting-art/chemical-contact-extra': problemArtChemicalContactExtra,
    'troubleshooting-art/chemical-contact-mixed': problemArtChemicalContactMixed,
    'troubleshooting-art/chemical-contact-unknown': problemArtChemicalContactUnknown,
    'troubleshooting-art/chemical-reaction-container': problemArtChemicalReactionContainer,
    'troubleshooting-art/chemical-reaction-exposure': problemArtChemicalReactionExposure,
    'troubleshooting-art/chemical-reaction-water': problemArtChemicalReactionWater,
    'troubleshooting-art/chlorine-chart-high': problemArtChlorineChartHigh,
    'troubleshooting-art/chlorine-chart-low': problemArtChlorineChartLow,
    'troubleshooting-art/chlorine-chart-mid': problemArtChlorineChartMid,
    'troubleshooting-art/chlorine-chart-unknown': problemArtChlorineChartUnknown,
    'troubleshooting-art/chlorine-chart-unreadable': problemArtChlorineChartUnreadable,
    'troubleshooting-art/chlorine-drops-lowest': problemArtChlorineDropsLowest,
    'troubleshooting-art/chlorine-drops-outside': problemArtChlorineDropsOutside,
    'troubleshooting-art/chlorine-drops-unknown': problemArtChlorineDropsUnknown,
    'troubleshooting-art/chlorine-drops-unreadable': problemArtChlorineDropsUnreadable,
    'troubleshooting-art/chlorine-drops-within': problemArtChlorineDropsWithin,
    'troubleshooting-art/chlorine-numeric-lowest': problemArtChlorineNumericLowest,
    'troubleshooting-art/chlorine-numeric-outside': problemArtChlorineNumericOutside,
    'troubleshooting-art/chlorine-numeric-unknown': problemArtChlorineNumericUnknown,
    'troubleshooting-art/chlorine-numeric-unreadable': problemArtChlorineNumericUnreadable,
    'troubleshooting-art/chlorine-numeric-within': problemArtChlorineNumericWithin,
    'troubleshooting-art/cleaner-battery-hazard': problemArtCleanerBatteryHazard,
    'troubleshooting-art/cleaner-control-alert': problemArtCleanerControlAlert,
    'troubleshooting-art/cleaner-control-battery': problemArtCleanerControlBattery,
    'troubleshooting-art/cleaner-control-offline': problemArtCleanerControlOffline,
    'troubleshooting-art/cleaner-control-pause': problemArtCleanerControlPause,
    'troubleshooting-art/cleaner-control-unknown': problemArtCleanerControlUnknown,
    'troubleshooting-art/cleaner-control-unresolved': problemArtCleanerControlUnresolved,
    'troubleshooting-art/cleaner-debris-clean': problemArtCleanerDebrisClean,
    'troubleshooting-art/cleaner-debris-damaged': problemArtCleanerDebrisDamaged,
    'troubleshooting-art/cleaner-debris-full': problemArtCleanerDebrisFull,
    'troubleshooting-art/cleaner-debris-unknown': problemArtCleanerDebrisUnknown,
    'troubleshooting-art/cleaner-drain-hazard': problemArtCleanerDrainHazard,
    'troubleshooting-art/cleaner-electrical': problemArtCleanerElectrical,
    'troubleshooting-art/cleaner-inspection-unknown': problemArtCleanerInspectionUnknown,
    'troubleshooting-art/cleaner-safe': problemArtCleanerSafe,
    'troubleshooting-art/equipment-area-dry': problemArtEquipmentAreaDry,
    'troubleshooting-art/equipment-area-electrical': problemArtEquipmentAreaElectrical,
    'troubleshooting-art/equipment-area-erosion': problemArtEquipmentAreaErosion,
    'troubleshooting-art/equipment-area-unknown': problemArtEquipmentAreaUnknown,
    'troubleshooting-art/filter-hazard': problemArtFilterHazard,
    'troubleshooting-art/pool-overflow': problemArtPoolOverflow,
    'troubleshooting-art/pool-source-direct': problemArtPoolSourceDirect,
    'troubleshooting-art/pool-source-runoff': problemArtPoolSourceRunoff,
    'troubleshooting-art/pool-source-unknown': problemArtPoolSourceUnknown,
    'troubleshooting-art/skimmer-level-low': problemArtSkimmerLevelLow,
    'troubleshooting-art/skimmer-level-normal': problemArtSkimmerLevelNormal,
    'troubleshooting-art/surface-source-fire': problemArtSurfaceSourceFire,
    'troubleshooting-art/surface-source-fuel': problemArtSurfaceSourceFuel,
    'troubleshooting-art/surface-source-ordinary': problemArtSurfaceSourceOrdinary,
    'troubleshooting-art/surface-source-product': problemArtSurfaceSourceProduct,
    'troubleshooting-art/surface-source-runoff': problemArtSurfaceSourceRunoff,
    'troubleshooting-art/surface-source-soap': problemArtSurfaceSourceSoap,
    'troubleshooting-art/surface-source-unknown': problemArtSurfaceSourceUnknown,
    'troubleshooting-art/test-method-color': problemArtTestMethodColor,
    'troubleshooting-art/test-method-count': problemArtTestMethodCount,
    'troubleshooting-art/test-method-digital': problemArtTestMethodDigital,
    'troubleshooting-art/test-method-store': problemArtTestMethodStore,
    'troubleshooting-art/test-method-strip': problemArtTestMethodStrip,
    'white-material/attached-crust': problemWhiteMaterialAttachedCrust,
    'white-material/loose-dust': problemWhiteMaterialLooseDust,
    'white-material/new-finish-dust': problemWhiteMaterialNewFinishDust,
    'white-material/peeling-finish': problemWhiteMaterialPeelingFinish,
    'white-material/product-grains': problemWhiteMaterialProductGrains,
    unknown: poolTypeUnknown,
};

/**
 * Solve Visible Problems drawings, exported from the sibling's canvas art as images.
 * Keyed by drawing name such as `pump:off`. Drawings the Learn tab already has stay in learnDiagramImages.
 */
export const problemDrawings: Record<string, ImageSourcePropType> = {
    'animalPool': problemDrawingAnimalPool,
    'animalStill': problemDrawingAnimalStill,
    'animalStill:alert': problemDrawingAnimalStill_alert,
    'basket:alert': problemDrawingBasket_alert,
    'bat': problemDrawingBat,
    'bothParticles': problemDrawingBothParticles,
    'bottle:wait': problemDrawingBottle_wait,
    'bottleCloud': problemDrawingBottleCloud,
    'brownSpot:check': problemDrawingBrownSpot_check,
    'brownSpot:cross': problemDrawingBrownSpot_cross,
    'brownSpot:repeat': problemDrawingBrownSpot_repeat,
    'brushCloud': problemDrawingBrushCloud,
    'bubbles:alert': problemDrawingBubbles_alert,
    'bubbles:repeat': problemDrawingBubbles_repeat,
    'bubbles:wait': problemDrawingBubbles_wait,
    'bucket:alert': problemDrawingBucket_alert,
    'bucket:check': problemDrawingBucket_check,
    'bucket:down': problemDrawingBucket_down,
    'bucket:equal': problemDrawingBucket_equal,
    'bucket:wait': problemDrawingBucket_wait,
    'chart:check': problemDrawingChart_check,
    'chlorinePair': problemDrawingChlorinePair,
    'chlorinePair:check': problemDrawingChlorinePair_check,
    'chlorinePair:cross': problemDrawingChlorinePair_cross,
    'chlorinePair:down': problemDrawingChlorinePair_down,
    'cleanerBag': problemDrawingCleanerBag,
    'cleanerBag:alert': problemDrawingCleanerBag_alert,
    'cleanerBag:down': problemDrawingCleanerBag_down,
    'cleanerBag:up': problemDrawingCleanerBag_up,
    'cleanerCordless': problemDrawingCleanerCordless,
    'cleanerCoverage': problemDrawingCleanerCoverage,
    'cleanerPressure': problemDrawingCleanerPressure,
    'cleanerRobot': problemDrawingCleanerRobot,
    'cleanerStuck': problemDrawingCleanerStuck,
    'cleanerSuction': problemDrawingCleanerSuction,
    'cleanerSuction:check': problemDrawingCleanerSuction_check,
    'cleanerTangle': problemDrawingCleanerTangle,
    'cleanerTangle:alert': problemDrawingCleanerTangle_alert,
    'clear:check': problemDrawingClear_check,
    'clipboard:check': problemDrawingClipboard_check,
    'clipboard:wait': problemDrawingClipboard_wait,
    'clock:check': problemDrawingClock_check,
    'clock:cross': problemDrawingClock_cross,
    'clock:new': problemDrawingClock_new,
    'clock:wait': problemDrawingClock_wait,
    'contaminatedWater': problemDrawingContaminatedWater,
    'controlConnection': problemDrawingControlConnection,
    'controlConnection:check': problemDrawingControlConnection_check,
    'controlConnection:cross': problemDrawingControlConnection_cross,
    'controlMode': problemDrawingControlMode,
    'controlMode:alert': problemDrawingControlMode_alert,
    'controlMode:check': problemDrawingControlMode_check,
    'controlMode:cross': problemDrawingControlMode_cross,
    'controlMode:equal': problemDrawingControlMode_equal,
    'controlMode:off': problemDrawingControlMode_off,
    'controlMode:repeat': problemDrawingControlMode_repeat,
    'controlSchedule': problemDrawingControlSchedule,
    'controlSchedule:check': problemDrawingControlSchedule_check,
    'controlSchedule:cross': problemDrawingControlSchedule_cross,
    'controlSchedule:repeat': problemDrawingControlSchedule_repeat,
    'controlScreen:alert': problemDrawingControlScreen_alert,
    'controlScreen:off': problemDrawingControlScreen_off,
    'copper': problemDrawingCopper,
    'copperIron': problemDrawingCopperIron,
    'copperIronManganese': problemDrawingCopperIronManganese,
    'copperManganese': problemDrawingCopperManganese,
    'coverPuddle': problemDrawingCoverPuddle,
    'darkSpots': problemDrawingDarkSpots,
    'darkSpots:expand': problemDrawingDarkSpots_expand,
    'darkSpots:repeat': problemDrawingDarkSpots_repeat,
    'deFilter:alert': problemDrawingDeFilter_alert,
    'deck': problemDrawingDeck,
    'deck:alert': problemDrawingDeck_alert,
    'deck:check': problemDrawingDeck_check,
    'deckLight': problemDrawingDeckLight,
    'depthClear': problemDrawingDepthClear,
    'depthHidden': problemDrawingDepthHidden,
    'doseExtra': problemDrawingDoseExtra,
    'doseMatch': problemDrawingDoseMatch,
    'drainDamage': problemDrawingDrainDamage,
    'electrical': problemDrawingElectrical,
    'entryUnsure': problemDrawingEntryUnsure,
    'equipmentLabel:alert': problemDrawingEquipmentLabel_alert,
    'equipmentLabel:check': problemDrawingEquipmentLabel_check,
    'equipmentLabel:cross': problemDrawingEquipmentLabel_cross,
    'farmAnimal': problemDrawingFarmAnimal,
    'filmAndJets': problemDrawingFilmAndJets,
    'filter:alert': problemDrawingFilter_alert,
    'filter:check': problemDrawingFilter_check,
    'filter:down': problemDrawingFilter_down,
    'filter:repeat': problemDrawingFilter_repeat,
    'flood': problemDrawingFlood,
    'flood:wait': problemDrawingFlood_wait,
    'floodPump': problemDrawingFloodPump,
    'floorDirt:alert': problemDrawingFloorDirt_alert,
    'floorDirt:expand': problemDrawingFloorDirt_expand,
    'fuel': problemDrawingFuel,
    'fumes': problemDrawingFumes,
    'fumes:alert': problemDrawingFumes_alert,
    'gasHeaterType': problemDrawingGasHeaterType,
    'gasHeaterType:alert': problemDrawingGasHeaterType_alert,
    'gauge:alert': problemDrawingGauge_alert,
    'gauge:check': problemDrawingGauge_check,
    'gauge:cross': problemDrawingGauge_cross,
    'gauge:down': problemDrawingGauge_down,
    'gauge:up': problemDrawingGauge_up,
    'gauge:wait': problemDrawingGauge_wait,
    'greenHaze:repeat': problemDrawingGreenHaze_repeat,
    'greenHaze:up': problemDrawingGreenHaze_up,
    'greenSpot:new': problemDrawingGreenSpot_new,
    'greenSpot:repeat': problemDrawingGreenSpot_repeat,
    'growthPink': problemDrawingGrowthPink,
    'growthPollen': problemDrawingGrowthPollen,
    'growthPollen:repeat': problemDrawingGrowthPollen_repeat,
    'growthWhite': problemDrawingGrowthWhite,
    'growthWhite:repeat': problemDrawingGrowthWhite_repeat,
    'heatPumpType': problemDrawingHeatPumpType,
    'heatPumpType:alert': problemDrawingHeatPumpType_alert,
    'heatPumpType:check': problemDrawingHeatPumpType_check,
    'heatPumpType:down': problemDrawingHeatPumpType_down,
    'heatPumpType:repeat': problemDrawingHeatPumpType_repeat,
    'heater:alert': problemDrawingHeater_alert,
    'heater:check': problemDrawingHeater_check,
    'heater:off': problemDrawingHeater_off,
    'heater:repeat': problemDrawingHeater_repeat,
    'heaterAlert': problemDrawingHeaterAlert,
    'heaterCompare': problemDrawingHeaterCompare,
    'heaterCompare:alert': problemDrawingHeaterCompare_alert,
    'heaterCompare:equal': problemDrawingHeaterCompare_equal,
    'heaterPause': problemDrawingHeaterPause,
    'iron': problemDrawingIron,
    'ironManganese': problemDrawingIronManganese,
    'jet:alert': problemDrawingJet_alert,
    'jet:check': problemDrawingJet_check,
    'jet:down': problemDrawingJet_down,
    'jetMaterial': problemDrawingJetMaterial,
    'jetPumpAir': problemDrawingJetPumpAir,
    'jetStopped': problemDrawingJetStopped,
    'jetWeak:alert': problemDrawingJetWeak_alert,
    'lightTint': problemDrawingLightTint,
    'manganese': problemDrawingManganese,
    'milky:new': problemDrawingMilky_new,
    'milky:repeat': problemDrawingMilky_repeat,
    'muddyWater': problemDrawingMuddyWater,
    'muddyWater:alert': problemDrawingMuddyWater_alert,
    'paleDust': problemDrawingPaleDust,
    'paleDust:alert': problemDrawingPaleDust_alert,
    'paleDust:check': problemDrawingPaleDust_check,
    'paw': problemDrawingPaw,
    'paw:alert': problemDrawingPaw_alert,
    'paw:check': problemDrawingPaw_check,
    'phone:check': problemDrawingPhone_check,
    'phone:cross': problemDrawingPhone_cross,
    'phone:new': problemDrawingPhone_new,
    'phone:off': problemDrawingPhone_off,
    'pipe:alert': problemDrawingPipe_alert,
    'pipe:check': problemDrawingPipe_check,
    'pipe:down': problemDrawingPipe_down,
    'poolIndoor': problemDrawingPoolIndoor,
    'poolLighting': problemDrawingPoolLighting,
    'poolLighting:alert': problemDrawingPoolLighting_alert,
    'poolLighting:check': problemDrawingPoolLighting_check,
    'poolLighting:cross': problemDrawingPoolLighting_cross,
    'poolLighting:down': problemDrawingPoolLighting_down,
    'poolLighting:new': problemDrawingPoolLighting_new,
    'poolLighting:off': problemDrawingPoolLighting_off,
    'poolSpaHeat': problemDrawingPoolSpaHeat,
    'poolSpaHeat:alert': problemDrawingPoolSpaHeat_alert,
    'poolSpaHeat:cross': problemDrawingPoolSpaHeat_cross,
    'productPair': problemDrawingProductPair,
    'productPair:alert': problemDrawingProductPair_alert,
    'pump:alert': problemDrawingPump_alert,
    'pump:check': problemDrawingPump_check,
    'pump:down': problemDrawingPump_down,
    'pump:equal': problemDrawingPump_equal,
    'pump:off': problemDrawingPump_off,
    'pump:repeat': problemDrawingPump_repeat,
    'pump:wait': problemDrawingPump_wait,
    'pumpAir': problemDrawingPumpAir,
    'pumpNoise:alert': problemDrawingPumpNoise_alert,
    'pumpNoise:off': problemDrawingPumpNoise_off,
    'pumpNoise:repeat': problemDrawingPumpNoise_repeat,
    'raccoon': problemDrawingRaccoon,
    'rainDebris': problemDrawingRainDebris,
    'raisedPool': problemDrawingRaisedPool,
    'refill': problemDrawingRefill,
    'refill:check': problemDrawingRefill_check,
    'refill:off': problemDrawingRefill_off,
    'refill:wait': problemDrawingRefill_wait,
    'robot:alert': problemDrawingRobot_alert,
    'robot:check': problemDrawingRobot_check,
    'robot:repeat': problemDrawingRobot_repeat,
    'robot:wait': problemDrawingRobot_wait,
    'runoff': problemDrawingRunoff,
    'rustRefill': problemDrawingRustRefill,
    'safetyAlarm': problemDrawingSafetyAlarm,
    'safetyAlarm:check': problemDrawingSafetyAlarm_check,
    'safetyAlarm:down': problemDrawingSafetyAlarm_down,
    'safetyAlarm:off': problemDrawingSafetyAlarm_off,
    'safetyCover': problemDrawingSafetyCover,
    'safetyCoverAuto': problemDrawingSafetyCoverAuto,
    'safetyCoverAuto:alert': problemDrawingSafetyCoverAuto_alert,
    'safetyCoverManual': problemDrawingSafetyCoverManual,
    'safetyCoverManual:check': problemDrawingSafetyCoverManual_check,
    'safetyCoverManual:wait': problemDrawingSafetyCoverManual_wait,
    'safetyCoverOther': problemDrawingSafetyCoverOther,
    'safetyCoverSolar': problemDrawingSafetyCoverSolar,
    'safetyEntry': problemDrawingSafetyEntry,
    'safetyEntry:alert': problemDrawingSafetyEntry_alert,
    'safetyEntry:check': problemDrawingSafetyEntry_check,
    'safetyEntry:off': problemDrawingSafetyEntry_off,
    'safetyFence': problemDrawingSafetyFence,
    'safetyFence:alert': problemDrawingSafetyFence_alert,
    'safetyFence:up': problemDrawingSafetyFence_up,
    'safetyGate': problemDrawingSafetyGate,
    'safetyGate:check': problemDrawingSafetyGate_check,
    'safetyGate:cross': problemDrawingSafetyGate_cross,
    'safetyGate:off': problemDrawingSafetyGate_off,
    'saltCell:alert': problemDrawingSaltCell_alert,
    'saltCell:check': problemDrawingSaltCell_check,
    'saltCell:cross': problemDrawingSaltCell_cross,
    'saltCell:repeat': problemDrawingSaltCell_repeat,
    'saltCell:wait': problemDrawingSaltCell_wait,
    'saltCellInspection': problemDrawingSaltCellInspection,
    'saltCrystal:check': problemDrawingSaltCrystal_check,
    'saltCrystal:down': problemDrawingSaltCrystal_down,
    'saltCrystal:up': problemDrawingSaltCrystal_up,
    'saltIssueCleared': problemDrawingSaltIssueCleared,
    'saltReadingMismatch': problemDrawingSaltReadingMismatch,
    'sample:alert': problemDrawingSample_alert,
    'sample:check': problemDrawingSample_check,
    'scale:alert': problemDrawingScale_alert,
    'skimmer:equal': problemDrawingSkimmer_equal,
    'slipperyDeck': problemDrawingSlipperyDeck,
    'smallAnimals': problemDrawingSmallAnimals,
    'solarHeatType': problemDrawingSolarHeatType,
    'solarHeatType:alert': problemDrawingSolarHeatType_alert,
    'solarHeatType:check': problemDrawingSolarHeatType_check,
    'solarHeatType:down': problemDrawingSolarHeatType_down,
    'solarHeatType:off': problemDrawingSolarHeatType_off,
    'solarHeatType:wait': problemDrawingSolarHeatType_wait,
    'solidWaste': problemDrawingSolidWaste,
    'solidWaste:alert': problemDrawingSolidWaste_alert,
    'spa:down': problemDrawingSpa_down,
    'spa:equal': problemDrawingSpa_equal,
    'spa:off': problemDrawingSpa_off,
    'spa:repeat': problemDrawingSpa_repeat,
    'spaLevel': problemDrawingSpaLevel,
    'spill': problemDrawingSpill,
    'steps:cross': problemDrawingSteps_cross,
    'surface:check': problemDrawingSurface_check,
    'surface:wait': problemDrawingSurface_wait,
    'surfaceAboveBelow': problemDrawingSurfaceAboveBelow,
    'surfaceBubbles': problemDrawingSurfaceBubbles,
    'surfaceCrack': problemDrawingSurfaceCrack,
    'surfaceDebris': problemDrawingSurfaceDebris,
    'surfaceDrain': problemDrawingSurfaceDrain,
    'surfaceFiberglass': problemDrawingSurfaceFiberglass,
    'surfaceFilm': problemDrawingSurfaceFilm,
    'surfaceFilm:check': problemDrawingSurfaceFilm_check,
    'surfaceFoam': problemDrawingSurfaceFoam,
    'surfaceFoam:alert': problemDrawingSurfaceFoam_alert,
    'surfaceLid': problemDrawingSurfaceLid,
    'surfaceMarks': problemDrawingSurfaceMarks,
    'surfaceMarks:check': problemDrawingSurfaceMarks_check,
    'surfaceMarks:expand': problemDrawingSurfaceMarks_expand,
    'surfaceMarks:small': problemDrawingSurfaceMarks_small,
    'surfacePebble': problemDrawingSurfacePebble,
    'surfacePeel': problemDrawingSurfacePeel,
    'surfacePlaster': problemDrawingSurfacePlaster,
    'surfacePlaster:check': problemDrawingSurfacePlaster_check,
    'surfacePlaster:new': problemDrawingSurfacePlaster_new,
    'surfaceRail': problemDrawingSurfaceRail,
    'surfaceTile': problemDrawingSurfaceTile,
    'surfaceTile:alert': problemDrawingSurfaceTile_alert,
    'surfaceTileClean': problemDrawingSurfaceTileClean,
    'surfaceUnknown': problemDrawingSurfaceUnknown,
    'surfaceVinyl': problemDrawingSurfaceVinyl,
    'surfaceVinyl:alert': problemDrawingSurfaceVinyl_alert,
    'suspendedParticles': problemDrawingSuspendedParticles,
    'testCh:check': problemDrawingTestCh_check,
    'testCh:up': problemDrawingTestCh_up,
    'testCl:alert': problemDrawingTestCl_alert,
    'testCl:back': problemDrawingTestCl_back,
    'testCl:check': problemDrawingTestCl_check,
    'testCl:down': problemDrawingTestCl_down,
    'testCl:new': problemDrawingTestCl_new,
    'testCl:up': problemDrawingTestCl_up,
    'testCya:alert': problemDrawingTestCya_alert,
    'testCya:check': problemDrawingTestCya_check,
    'testCya:up': problemDrawingTestCya_up,
    'testMetal:alert': problemDrawingTestMetal_alert,
    'testMetal:check': problemDrawingTestMetal_check,
    'testMetal:cross': problemDrawingTestMetal_cross,
    'testPair:alert': problemDrawingTestPair_alert,
    'testPair:check': problemDrawingTestPair_check,
    'testPo:down': problemDrawingTestPo_down,
    'testTa:up': problemDrawingTestTa_up,
    'thermometer:alert': problemDrawingThermometer_alert,
    'thermometer:check': problemDrawingThermometer_check,
    'thermometer:equal': problemDrawingThermometer_equal,
    'thermometer:up': problemDrawingThermometer_up,
    'tintBoth': problemDrawingTintBoth,
    'tinted': problemDrawingTinted,
    'tinted:alert': problemDrawingTinted_alert,
    'unsafeAccess': problemDrawingUnsafeAccess,
    'wasteTanker': problemDrawingWasteTanker,
    'wildlifeAlive': problemDrawingWildlifeAlive,
    'wildlifeAlive:alert': problemDrawingWildlifeAlive_alert,
    'wildlifeAustralia': problemDrawingWildlifeAustralia,
    'wildlifeBirdDroppings': problemDrawingWildlifeBirdDroppings,
    'wildlifeFrance': problemDrawingWildlifeFrance,
    'wildlifeGator': problemDrawingWildlifeGator,
    'wildlifeGlobe': problemDrawingWildlifeGlobe,
    'wildlifeGone': problemDrawingWildlifeGone,
    'wildlifeIguana': problemDrawingWildlifeIguana,
    'wildlifeMissing': problemDrawingWildlifeMissing,
    'wildlifeRaccoon': problemDrawingWildlifeRaccoon,
    'wildlifeSnake': problemDrawingWildlifeSnake,
    'wildlifeSpain': problemDrawingWildlifeSpain,
    'wildlifeStill': problemDrawingWildlifeStill,
    'wildlifeTrapped': problemDrawingWildlifeTrapped,
    'wildlifeUSA': problemDrawingWildlifeUSA,
    'wildlifeUnknown': problemDrawingWildlifeUnknown,
    'wildlifeVarious': problemDrawingWildlifeVarious,
    'yardRunoff': problemDrawingYardRunoff,
};

/**
 * Pictures inside the Solve Visible Problems "Learn more" cards, exported from the sibling at phone width.
 * Keyed by card and part: 'bucket-test:art' (top picture) or 'which-basket:0' (block 0). A ':es' key is the Spanish version.
 */
export const infoCardImages: Record<string, ImageSourcePropType> = {
    'access-alarms:art': infoCardArt_access_alarms_art,
    'access-alarms:art:es': infoCardArt_access_alarms_art_es,
    'access-entry:art': infoCardArt_access_entry_art,
    'access-entry:art:es': infoCardArt_access_entry_art_es,
    'access-gate-parts:art': infoCardArt_access_gate_parts_art,
    'access-gate-parts:art:es': infoCardArt_access_gate_parts_art_es,
    'access-layers:art': infoCardArt_access_layers_art,
    'access-layers:art:es': infoCardArt_access_layers_art_es,
    'alkalinity:art': infoCardArt_alkalinity_art,
    'alkalinity:art:es': infoCardArt_alkalinity_art_es,
    'animal-water:0': infoCardArt_animal_water_0,
    'animal-water:0:es': infoCardArt_animal_water_0_es,
    'autofill:art': infoCardArt_autofill_art,
    'autofill:art:es': infoCardArt_autofill_art_es,
    'backwash-discharge:art': infoCardArt_backwash_discharge_art,
    'backwash-discharge:art:es': infoCardArt_backwash_discharge_art_es,
    'balance-measurements:art': infoCardArt_balance_measurements_art,
    'balance-measurements:art:es': infoCardArt_balance_measurements_art_es,
    'balance-targets:art': infoCardArt_balance_targets_art,
    'balance-targets:art:es': infoCardArt_balance_targets_art_es,
    'black-algae-brush:0': infoCardArt_black_algae_brush_0,
    'black-algae-finish:0': infoCardArt_black_algae_finish_0,
    'black-algae-untreated:0': infoCardArt_black_algae_untreated_0,
    'bucket-test:art': infoCardArt_bucket_test_art,
    'bucket-test:art:es': infoCardArt_bucket_test_art_es,
    'calcium-hardness:art': infoCardArt_calcium_hardness_art,
    'calcium-hardness:art:es': infoCardArt_calcium_hardness_art_es,
    'chemical-label:art': infoCardArt_chemical_label_art,
    'chemical-label:art:es': infoCardArt_chemical_label_art_es,
    'chlorine-demand:art': infoCardArt_chlorine_demand_art,
    'chlorine-demand:art:es': infoCardArt_chlorine_demand_art_es,
    'chlorine-false-low:art': infoCardArt_chlorine_false_low_art,
    'chlorine-false-low:art:es': infoCardArt_chlorine_false_low_art_es,
    'chlorine-target:art': infoCardArt_chlorine_target_art,
    'chlorine-target:art:es': infoCardArt_chlorine_target_art_es,
    'chlorine:art': infoCardArt_chlorine_art,
    'chlorine:art:es': infoCardArt_chlorine_art_es,
    'cleaner-booster:art': infoCardArt_cleaner_booster_art,
    'cleaner-booster:art:es': infoCardArt_cleaner_booster_art_es,
    'cleaner-cable-layout:art': infoCardArt_cleaner_cable_layout_art,
    'cleaner-cable-layout:art:es': infoCardArt_cleaner_cable_layout_art_es,
    'cleaner-collector:0': infoCardArt_cleaner_collector_0,
    'cleaner-collector:0:es': infoCardArt_cleaner_collector_0_es,
    'cleaner-coverage:art': infoCardArt_cleaner_coverage_art,
    'cleaner-coverage:art:es': infoCardArt_cleaner_coverage_art_es,
    'cleaner-dirt-source:art': infoCardArt_cleaner_dirt_source_art,
    'cleaner-dirt-source:art:es': infoCardArt_cleaner_dirt_source_art_es,
    'cleaner-layout:art': infoCardArt_cleaner_layout_art,
    'cleaner-layout:art:es': infoCardArt_cleaner_layout_art_es,
    'cleaner-model-label:art': infoCardArt_cleaner_model_label_art,
    'cleaner-model-label:art:es': infoCardArt_cleaner_model_label_art_es,
    'cleaner-pool-flow:art': infoCardArt_cleaner_pool_flow_art,
    'cleaner-pool-flow:art:es': infoCardArt_cleaner_pool_flow_art_es,
    'cleaner-stick-point:art': infoCardArt_cleaner_stick_point_art,
    'cleaner-stick-point:art:es': infoCardArt_cleaner_stick_point_art_es,
    'cleaner-types:art': infoCardArt_cleaner_types_art,
    'cleaner-types:art:es': infoCardArt_cleaner_types_art_es,
    'combined-chlorine:art': infoCardArt_combined_chlorine_art,
    'combined-chlorine:art:es': infoCardArt_combined_chlorine_art_es,
    'control-connection:art': infoCardArt_control_connection_art,
    'control-connection:art:es': infoCardArt_control_connection_art_es,
    'control-modes:art': infoCardArt_control_modes_art,
    'control-modes:art:es': infoCardArt_control_modes_art_es,
    'control-schedule:art': infoCardArt_control_schedule_art,
    'control-schedule:art:es': infoCardArt_control_schedule_art_es,
    'cover-safety:art': infoCardArt_cover_safety_art,
    'cover-safety:art:es': infoCardArt_cover_safety_art_es,
    'cya-low:art': infoCardArt_cya_low_art,
    'cya-low:art:es': infoCardArt_cya_low_art_es,
    'dark-spots:art': infoCardArt_dark_spots_art,
    'dark-spots:art:es': infoCardArt_dark_spots_art_es,
    'disinfection-clock:art': infoCardArt_disinfection_clock_art,
    'disinfection-clock:art:es': infoCardArt_disinfection_clock_art_es,
    'disinfection-restart:art': infoCardArt_disinfection_restart_art,
    'disinfection-restart:art:es': infoCardArt_disinfection_restart_art_es,
    'drain-cover-from-deck:art': infoCardArt_drain_cover_from_deck_art,
    'drain-cover-from-deck:art:es': infoCardArt_drain_cover_from_deck_art_es,
    'drip-notes:art': infoCardArt_drip_notes_art,
    'drip-notes:art:es': infoCardArt_drip_notes_art_es,
    'equipment-model:art': infoCardArt_equipment_model_art,
    'equipment-model:art:es': infoCardArt_equipment_model_art_es,
    'fill-water-test:art': infoCardArt_fill_water_test_art,
    'fill-water-test:art:es': infoCardArt_fill_water_test_art_es,
    'filter-air-relief:art': infoCardArt_filter_air_relief_art,
    'filter-air-relief:art:es': infoCardArt_filter_air_relief_art_es,
    'filter-air-valve-startup:0': infoCardArt_filter_air_valve_startup_0,
    'filter-air-valve-startup:0:es': infoCardArt_filter_air_valve_startup_0_es,
    'filter-bypass-test:art': infoCardArt_filter_bypass_test_art,
    'filter-bypass-test:art:es': infoCardArt_filter_bypass_test_art_es,
    'filter-cleaning-overview:1': infoCardArt_filter_cleaning_overview_1,
    'filter-cleaning-overview:1:es': infoCardArt_filter_cleaning_overview_1_es,
    'filter-media-or-debris:art': infoCardArt_filter_media_or_debris_art,
    'filter-media-or-debris:art:es': infoCardArt_filter_media_or_debris_art_es,
    'filter-reading:1': infoCardArt_filter_reading_1,
    'filter-reading:1:es': infoCardArt_filter_reading_1_es,
    'fire-draining:art': infoCardArt_fire_draining_art,
    'fire-draining:art:es': infoCardArt_fire_draining_art_es,
    'fire-protection:art': infoCardArt_fire_protection_art,
    'fire-protection:art:es': infoCardArt_fire_protection_art_es,
    'fire-sources:art': infoCardArt_fire_sources_art,
    'fire-sources:art:es': infoCardArt_fire_sources_art_es,
    'growth-lookalikes:2': infoCardArt_growth_lookalikes_2,
    'growth-lookalikes:2:es': infoCardArt_growth_lookalikes_2_es,
    'growth-lookalikes:art': infoCardArt_growth_lookalikes_art,
    'growth-lookalikes:art:es': infoCardArt_growth_lookalikes_art_es,
    'growth-treatment:2': infoCardArt_growth_treatment_2,
    'growth-treatment:2:es': infoCardArt_growth_treatment_2_es,
    'heater-bypass:0': infoCardArt_heater_bypass_0,
    'heater-bypass:0:es': infoCardArt_heater_bypass_0_es,
    'heater-code-notes:art': infoCardArt_heater_code_notes_art,
    'heater-code-notes:art:es': infoCardArt_heater_code_notes_art_es,
    'heater-startup:art': infoCardArt_heater_startup_art,
    'heater-startup:art:es': infoCardArt_heater_startup_art_es,
    'heating-controls:art': infoCardArt_heating_controls_art,
    'heating-controls:art:es': infoCardArt_heating_controls_art_es,
    'heating-pauses:art': infoCardArt_heating_pauses_art,
    'heating-pauses:art:es': infoCardArt_heating_pauses_art_es,
    'heating-temperature:art': infoCardArt_heating_temperature_art,
    'heating-temperature:art:es': infoCardArt_heating_temperature_art_es,
    'heating-types:0': infoCardArt_heating_types_0,
    'heating-types:0:es': infoCardArt_heating_types_0_es,
    'light-controls:art': infoCardArt_light_controls_art,
    'light-controls:art:es': infoCardArt_light_controls_art_es,
    'metal-stain:art': infoCardArt_metal_stain_art,
    'metal-stain:art:es': infoCardArt_metal_stain_art_es,
    'normal-water-level:1': infoCardArt_normal_water_level_1,
    'normal-water-level:1:es': infoCardArt_normal_water_level_1_es,
    'overnight-chlorine:art': infoCardArt_overnight_chlorine_art,
    'overnight-chlorine:art:es': infoCardArt_overnight_chlorine_art_es,
    'ph-test-number:art': infoCardArt_ph_test_number_art,
    'ph-test-number:art:es': infoCardArt_ph_test_number_art_es,
    'phosphate-remover-label:art': infoCardArt_phosphate_remover_label_art,
    'phosphate-remover-label:art:es': infoCardArt_phosphate_remover_label_art_es,
    'phosphate-test-reading:art': infoCardArt_phosphate_test_reading_art,
    'phosphate-test-reading:art:es': infoCardArt_phosphate_test_reading_art_es,
    'ph:art': infoCardArt_ph_art,
    'ph:art:es': infoCardArt_ph_art_es,
    'pollen-growth:art': infoCardArt_pollen_growth_art,
    'pollen-growth:art:es': infoCardArt_pollen_growth_art_es,
    'pool-fittings:art': infoCardArt_pool_fittings_art,
    'pool-fittings:art:es': infoCardArt_pool_fittings_art_es,
    'pool-spa-water-path:art': infoCardArt_pool_spa_water_path_art,
    'pool-spa-water-path:art:es': infoCardArt_pool_spa_water_path_art_es,
    'product-dose:art': infoCardArt_product_dose_art,
    'product-dose:art:es': infoCardArt_product_dose_art_es,
    'pump-lid-seal:art': infoCardArt_pump_lid_seal_art,
    'pump-lid-seal:art:es': infoCardArt_pump_lid_seal_art_es,
    'pump-prime:1': infoCardArt_pump_prime_1,
    'pump-prime:1:es': infoCardArt_pump_prime_1_es,
    'pump-start-signs:art': infoCardArt_pump_start_signs_art,
    'pump-start-signs:art:es': infoCardArt_pump_start_signs_art_es,
    'pump-symptoms:1': infoCardArt_pump_symptoms_1,
    'pump-symptoms:1:es': infoCardArt_pump_symptoms_1_es,
    'pump-weak-jets:art': infoCardArt_pump_weak_jets_art,
    'pump-weak-jets:art:es': infoCardArt_pump_weak_jets_art_es,
    'rain-or-flood:0': infoCardArt_rain_or_flood_0,
    'rain-or-flood:0:es': infoCardArt_rain_or_flood_0_es,
    'return-jet:art': infoCardArt_return_jet_art,
    'return-jet:art:es': infoCardArt_return_jet_art_es,
    'salt-alert-reading:art': infoCardArt_salt_alert_reading_art,
    'salt-alert-reading:art:es': infoCardArt_salt_alert_reading_art_es,
    'salt-cell-care:1': infoCardArt_salt_cell_care_1,
    'salt-cell-care:1:es': infoCardArt_salt_cell_care_1_es,
    'salt-control-location:1': infoCardArt_salt_control_location_1,
    'salt-control-location:1:es': infoCardArt_salt_control_location_1_es,
    'salt-output-percent:art': infoCardArt_salt_output_percent_art,
    'salt-output-percent:art:es': infoCardArt_salt_output_percent_art_es,
    'salt-reading:1': infoCardArt_salt_reading_1,
    'salt-reading:1:es': infoCardArt_salt_reading_1_es,
    'salt-system:1': infoCardArt_salt_system_1,
    'salt-system:1:es': infoCardArt_salt_system_1_es,
    'scale:art': infoCardArt_scale_art,
    'scale:art:es': infoCardArt_scale_art_es,
    'shock-choice:art': infoCardArt_shock_choice_art,
    'shock-choice:art:es': infoCardArt_shock_choice_art_es,
    'spa-transfer:art': infoCardArt_spa_transfer_art,
    'spa-transfer:art:es': infoCardArt_spa_transfer_art_es,
    'stabilizer-care:art': infoCardArt_stabilizer_care_art,
    'stabilizer-care:art:es': infoCardArt_stabilizer_care_art_es,
    'stabilizer-test:art': infoCardArt_stabilizer_test_art,
    'stabilizer-test:art:es': infoCardArt_stabilizer_test_art_es,
    'surface-finish:art': infoCardArt_surface_finish_art,
    'surface-finish:art:es': infoCardArt_surface_finish_art_es,
    'surface-foam:art': infoCardArt_surface_foam_art,
    'surface-foam:art:es': infoCardArt_surface_foam_art_es,
    'surface-marks:art': infoCardArt_surface_marks_art,
    'surface-marks:art:es': infoCardArt_surface_marks_art_es,
    'surface-mold:art': infoCardArt_surface_mold_art,
    'surface-mold:art:es': infoCardArt_surface_mold_art_es,
    'surface-peeling:art': infoCardArt_surface_peeling_art,
    'surface-peeling:art:es': infoCardArt_surface_peeling_art_es,
    'surface-repair:art': infoCardArt_surface_repair_art,
    'surface-repair:art:es': infoCardArt_surface_repair_art_es,
    'surface-ring:art': infoCardArt_surface_ring_art,
    'surface-ring:art:es': infoCardArt_surface_ring_art_es,
    'surface-tile-edge:art': infoCardArt_surface_tile_edge_art,
    'surface-tile-edge:art:es': infoCardArt_surface_tile_edge_art_es,
    'test-range-example:art': infoCardArt_test_range_example_art,
    'test-range-example:art:es': infoCardArt_test_range_example_art_es,
    'test-range:art': infoCardArt_test_range_art,
    'test-range:art:es': infoCardArt_test_range_art_es,
    'unknown-surface:art': infoCardArt_unknown_surface_art,
    'unknown-surface:art:es': infoCardArt_unknown_surface_art_es,
    'water-balance:art': infoCardArt_water_balance_art,
    'water-balance:art:es': infoCardArt_water_balance_art_es,
    'water-cloud-location:1': infoCardArt_water_cloud_location_1,
    'water-cloud-location:1:es': infoCardArt_water_cloud_location_1_es,
    'water-dark-stop:art': infoCardArt_water_dark_stop_art,
    'water-dark-stop:art:es': infoCardArt_water_dark_stop_art_es,
    'water-dead-algae:0': infoCardArt_water_dead_algae_0,
    'water-dead-algae:0:es': infoCardArt_water_dead_algae_0_es,
    'water-debris-tool:art': infoCardArt_water_debris_tool_art,
    'water-debris-tool:art:es': infoCardArt_water_debris_tool_art_es,
    'water-exchange-plan:art': infoCardArt_water_exchange_plan_art,
    'water-exchange-plan:art:es': infoCardArt_water_exchange_plan_art_es,
    'water-film-source:art': infoCardArt_water_film_source_art,
    'water-film-source:art:es': infoCardArt_water_film_source_art_es,
    'water-growth-return:art': infoCardArt_water_growth_return_art,
    'water-growth-return:art:es': infoCardArt_water_growth_return_art_es,
    'water-label-ingredients:art': infoCardArt_water_label_ingredients_art,
    'water-label-ingredients:art:es': infoCardArt_water_label_ingredients_art_es,
    'water-leaf-or-metal:0': infoCardArt_water_leaf_or_metal_0,
    'water-leaf-or-metal:0:es': infoCardArt_water_leaf_or_metal_0_es,
    'water-loss:art': infoCardArt_water_loss_art,
    'water-loss:art:es': infoCardArt_water_loss_art_es,
    'water-metal-test:art': infoCardArt_water_metal_test_art,
    'water-metal-test:art:es': infoCardArt_water_metal_test_art_es,
    'water-rain-or-runoff:art': infoCardArt_water_rain_or_runoff_art,
    'water-rain-or-runoff:art:es': infoCardArt_water_rain_or_runoff_art_es,
    'water-repeat-haze:art': infoCardArt_water_repeat_haze_art,
    'water-repeat-haze:art:es': infoCardArt_water_repeat_haze_art_es,
    'water-scale-risk:art': infoCardArt_water_scale_risk_art,
    'water-scale-risk:art:es': infoCardArt_water_scale_risk_art_es,
    'water-tests:art': infoCardArt_water_tests_art,
    'water-tests:art:es': infoCardArt_water_tests_art_es,
    'which-basket:0': infoCardArt_which_basket_0,
    'which-basket:0:es': infoCardArt_which_basket_0_es,
    'wildlife-help:0': infoCardArt_wildlife_help_0,
    'wildlife-help:0:es': infoCardArt_wildlife_help_0_es,
    'filter:cartridge': infoCardArt_filter_cartridge,
    'filter:cartridge:es': infoCardArt_filter_cartridge_es,
    'filter:de': infoCardArt_filter_de,
    'filter:de:es': infoCardArt_filter_de_es,
    'filter:sand': infoCardArt_filter_sand,
    'filter:sand:es': infoCardArt_filter_sand_es,
};
