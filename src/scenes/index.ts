import type React from "react";
import type { VisualKey } from "../types";
import type { SceneProps } from "./common";
import { AntsScene } from "./AntsScene";
import { BirdsScene } from "./BirdsScene";
import { BookScene } from "./BookScene";
import { GardenScene } from "./GardenScene";
import { RoadScene } from "./RoadScene";
import { TasbihWorldScene } from "./TasbihWorldScene";
import { ArmyScene } from "./ArmyScene";
import { CityScene } from "./CityScene";
import { DarknessScene } from "./DarknessScene";
import { DoaScene } from "./DoaScene";
import { HikmahScene } from "./HikmahScene";
import { IntroScene } from "./IntroScene";
import { KingdomScene } from "./KingdomScene";
import { LeavingScene } from "./LeavingScene";
import { LotsScene } from "./LotsScene";
import { OutroScene } from "./OutroScene";
import { QuizScene } from "./QuizScene";
import { ReturnScene } from "./ReturnScene";
import { ShipScene } from "./ShipScene";
import { ShoreScene } from "./ShoreScene";
import { ArkBuildScene, FloodScene, JudiScene } from "./ArkScenes";
import { CityEmptyScene, FireBuildScene, FireScene, IdolsCloseScene, IdolsScene, SkyEarthScene } from "./IbrahimScenes";
import { CallLightScene, DawnHillsScene, DesertScene, FootprintsScene, NightDreamScene, RamScene, TentScene } from "./IsmailScenes";
import { DustArmyScene, EgyptScene, NightRoadScene, SeaCalmScene, SeaCloseScene, SeaPathScene, SeaShoreScene, SeaStrikeScene } from "./MusaScenes";
import { BoatScene, FishBasketScene, FishJumpScene, HomeLightScene, KingBoatsScene, MeadowScene, TwoSeasScene, VillageScene, WallScene } from "./KhidirScenes";
import {
  CaravanScene,
  DreamCowsScene,
  GranaryScene,
  PrisonScene,
  ShirtLightScene,
  StarsDreamScene,
  WellScene,
} from "./YusufScenes";
import { AyyubGardenScene, GoldLocustsScene, NightGardenScene, SpringScene } from "./AyyubScenes";
import { EmptyBranchScene, GiftsScene, GlassPalaceScene, HudhudFlyScene, LetterScene, SabaScene, ThroneScene } from "./HudhudScenes";
import { StormScene } from "./StormScene";
import { BannersScene, IronScene, PalaceBannersScene, RiverScene, TasbihMountainsScene, ToysScene } from "./DawudScenes";
import { SwallowScene } from "./SwallowScene";
import { DawnDuskScene, MihrabScene, NameStarScene, ScrollLightScene, StarsLampScene, ThreeNightsScene, WorkshopScene } from "./ZakariyaScenes";
import { AikahScene, CityQuietScene, CoinsScene, DoorLightScene, MadyanScene, MarketScene, MeasureScene, QuakeScene, ScaleScene, ShareCakeScene, SkyCloudScene } from "./SyuaibScenes";
import { BankStepsScene, ChestPalaceScene, ChestReedsScene, ChestRiverScene, NestCareScene, PalaceGardenScene, RiverDawnScene, RiverHomeScene } from "./MusaBayiScenes";
import { CamelScene, NearNightScene, OasisScene, PetCareScene, RockCarveScene, RockCityScene, ShalihWellScene, SproutLandScene, SwingTurnScene, ThreeDaysScene, TurnBoardScene } from "./ShalihScenes";
import { AdGardenScene, AdPalaceScene, AdPathScene, AdPillarsScene, AdSafeScene, AdStrongScene, AdValleyScene, CloudComingScene, CreaturesScene, RainGiftScene, WestWindScene, WindDaysScene, WindHomeScene, WindSignsScene, WindValleyScene, WindowScene } from "./HudScenes";
import { BloomScene, DawnLightScene, DuskLandScene, EarthEmptyScene, EarthGlobeScene, FireSoilScene, LearnScene, LeavesFallScene, LightPathScene, NamesScene, NightGlowScene, OneTreeScene, ParadiseScene, SalamHomeScene, SalamSkyScene, SoilScene, SpillScene } from "./AdamScenes";

type VisualConfig = {
  component: React.FC<SceneProps>;
  // Avatar Ghu kecil di pojok kiri bawah (untuk scene kisah)
  avatar: boolean;
  // Posisi kiri teks subtitle; null = subtitle disembunyikan
  captionsLeft: number | null;
  // Scene dengan Ghu badan penuh: subtitle di tengah, Ghu bisa di kiri atau kanan
  ghuStage?: boolean;
};

export const visuals: Record<VisualKey, VisualConfig> = {
  intro: { component: IntroScene, avatar: false, captionsLeft: 520, ghuStage: true },
  kingdom: { component: KingdomScene, avatar: true, captionsLeft: 330 },
  birds: { component: BirdsScene, avatar: true, captionsLeft: 330 },
  road: { component: RoadScene, avatar: true, captionsLeft: 330 },
  garden: { component: GardenScene, avatar: true, captionsLeft: 330 },
  book: { component: BookScene, avatar: true, captionsLeft: 330 },
  tasbihWorld: { component: TasbihWorldScene, avatar: true, captionsLeft: 330 },
  army: { component: ArmyScene, avatar: true, captionsLeft: 330 },
  ants: { component: AntsScene, avatar: true, captionsLeft: 330 },
  city: { component: CityScene, avatar: true, captionsLeft: 330 },
  leaving: { component: LeavingScene, avatar: true, captionsLeft: 330 },
  ship: { component: ShipScene, avatar: true, captionsLeft: 330 },
  storm: { component: StormScene, avatar: true, captionsLeft: 330 },
  lots: { component: LotsScene, avatar: true, captionsLeft: 330 },
  swallow: { component: SwallowScene, avatar: true, captionsLeft: 330 },
  darkness: { component: DarknessScene, avatar: true, captionsLeft: 330 },
  arkBuild: { component: ArkBuildScene, avatar: true, captionsLeft: 330 },
  flood: { component: FloodScene, avatar: true, captionsLeft: 330 },
  judi: { component: JudiScene, avatar: true, captionsLeft: 330 },
  idols: { component: IdolsScene, avatar: true, captionsLeft: 330 },
  idolsClose: { component: IdolsCloseScene, avatar: true, captionsLeft: 330 },
  idolsBroken: { component: IdolsScene, avatar: true, captionsLeft: 330 },
  idolsAsk: { component: IdolsScene, avatar: true, captionsLeft: 330 },
  cityEmpty: { component: CityEmptyScene, avatar: true, captionsLeft: 330 },
  skyEarth: { component: SkyEarthScene, avatar: true, captionsLeft: 330 },
  fire: { component: FireScene, avatar: true, captionsLeft: 330 },
  fireBuild: { component: FireBuildScene, avatar: true, captionsLeft: 330 },
  fireCool: { component: FireScene, avatar: true, captionsLeft: 330 },
  desert: { component: DesertScene, avatar: true, captionsLeft: 330 },
  footprints: { component: FootprintsScene, avatar: true, captionsLeft: 330 },
  tent: { component: TentScene, avatar: true, captionsLeft: 330 },
  tentNight: { component: TentScene, avatar: true, captionsLeft: 330 },
  tentDawn: { component: TentScene, avatar: true, captionsLeft: 330 },
  nightDream: { component: NightDreamScene, avatar: true, captionsLeft: 330 },
  dawnHills: { component: DawnHillsScene, avatar: true, captionsLeft: 330 },
  callLight: { component: CallLightScene, avatar: true, captionsLeft: 330 },
  ram: { component: RamScene, avatar: true, captionsLeft: 330 },
  egypt: { component: EgyptScene, avatar: true, captionsLeft: 330 },
  egyptDark: { component: EgyptScene, avatar: true, captionsLeft: 330 },
  nightRoad: { component: NightRoadScene, avatar: true, captionsLeft: 330 },
  dustArmy: { component: DustArmyScene, avatar: true, captionsLeft: 330 },
  seaShore: { component: SeaShoreScene, avatar: true, captionsLeft: 330 },
  seaStrike: { component: SeaStrikeScene, avatar: true, captionsLeft: 330 },
  seaSplit: { component: SeaStrikeScene, avatar: true, captionsLeft: 330 },
  seaPath: { component: SeaPathScene, avatar: true, captionsLeft: 330 },
  seaClose: { component: SeaCloseScene, avatar: true, captionsLeft: 330 },
  seaCalm: { component: SeaCalmScene, avatar: true, captionsLeft: 330 },
  farShore: { component: SeaCalmScene, avatar: true, captionsLeft: 330 },
  twoSeas: { component: TwoSeasScene, avatar: true, captionsLeft: 330 },
  fishBasket: { component: FishBasketScene, avatar: true, captionsLeft: 330 },
  fishJump: { component: FishJumpScene, avatar: true, captionsLeft: 330 },
  boat: { component: BoatScene, avatar: true, captionsLeft: 330 },
  boatBird: { component: BoatScene, avatar: true, captionsLeft: 330 },
  boatHole: { component: BoatScene, avatar: true, captionsLeft: 330 },
  kingBoats: { component: KingBoatsScene, avatar: true, captionsLeft: 330 },
  meadow: { component: MeadowScene, avatar: true, captionsLeft: 330 },
  homeLight: { component: HomeLightScene, avatar: true, captionsLeft: 330 },
  village: { component: VillageScene, avatar: true, captionsLeft: 330 },
  wallLean: { component: WallScene, avatar: true, captionsLeft: 330 },
  wallFixed: { component: WallScene, avatar: true, captionsLeft: 330 },
  wallTreasure: { component: WallScene, avatar: true, captionsLeft: 330 },
  starsDream: { component: StarsDreamScene, avatar: true, captionsLeft: 330 },
  well: { component: WellScene, avatar: true, captionsLeft: 330 },
  caravan: { component: CaravanScene, avatar: true, captionsLeft: 330 },
  prison: { component: PrisonScene, avatar: true, captionsLeft: 330 },
  dreamCows: { component: DreamCowsScene, avatar: true, captionsLeft: 330 },
  granary: { component: GranaryScene, avatar: true, captionsLeft: 330 },
  shirtLight: { component: ShirtLightScene, avatar: true, captionsLeft: 330 },
  cloudyGarden: { component: AyyubGardenScene, avatar: true, captionsLeft: 330 },
  witheredGarden: { component: AyyubGardenScene, avatar: true, captionsLeft: 330 },
  bloomGarden: { component: AyyubGardenScene, avatar: true, captionsLeft: 330 },
  nightGarden: { component: NightGardenScene, avatar: true, captionsLeft: 330 },
  springRock: { component: SpringScene, avatar: true, captionsLeft: 330 },
  spring: { component: SpringScene, avatar: true, captionsLeft: 330 },
  goldLocusts: { component: GoldLocustsScene, avatar: true, captionsLeft: 330 },
  emptyBranch: { component: EmptyBranchScene, avatar: true, captionsLeft: 330 },
  hudhudFly: { component: HudhudFlyScene, avatar: true, captionsLeft: 330 },
  hudhudReturn: { component: HudhudFlyScene, avatar: true, captionsLeft: 330 },
  saba: { component: SabaScene, avatar: true, captionsLeft: 330 },
  sabaThrone: { component: SabaScene, avatar: true, captionsLeft: 330 },
  sabaSun: { component: SabaScene, avatar: true, captionsLeft: 330 },
  letter: { component: LetterScene, avatar: true, captionsLeft: 330 },
  letterFly: { component: LetterScene, avatar: true, captionsLeft: 330 },
  letterOpen: { component: LetterScene, avatar: true, captionsLeft: 330 },
  gifts: { component: GiftsScene, avatar: true, captionsLeft: 330 },
  throneEmpty: { component: ThroneScene, avatar: true, captionsLeft: 330 },
  throneAppear: { component: ThroneScene, avatar: true, captionsLeft: 330 },
  glassPalace: { component: GlassPalaceScene, avatar: true, captionsLeft: 330 },
  palaceBanners: { component: PalaceBannersScene, avatar: true, captionsLeft: 330 },
  riverMarch: { component: RiverScene, avatar: true, captionsLeft: 330 },
  river: { component: RiverScene, avatar: true, captionsLeft: 330 },
  riverFew: { component: RiverScene, avatar: true, captionsLeft: 330 },
  bannersFew: { component: BannersScene, avatar: true, captionsLeft: 330 },
  bannersMany: { component: BannersScene, avatar: true, captionsLeft: 330 },
  bannersClash: { component: BannersScene, avatar: true, captionsLeft: 330 },
  bannersWin: { component: BannersScene, avatar: true, captionsLeft: 330 },
  mountainsTasbih: { component: TasbihMountainsScene, avatar: true, captionsLeft: 330 },
  birdsTasbih: { component: TasbihMountainsScene, avatar: true, captionsLeft: 330 },
  ironGlow: { component: IronScene, avatar: true, captionsLeft: 330 },
  ironSoft: { component: IronScene, avatar: true, captionsLeft: 330 },
  armorRings: { component: IronScene, avatar: true, captionsLeft: 330 },
  armor: { component: IronScene, avatar: true, captionsLeft: 330 },
  toys: { component: ToysScene, avatar: true, captionsLeft: 330 },
  workshop: { component: WorkshopScene, avatar: true, captionsLeft: 330 },
  mihrab: { component: MihrabScene, avatar: true, captionsLeft: 330 },
  mihrabRezeki: { component: MihrabScene, avatar: true, captionsLeft: 330 },
  mihrabNight: { component: MihrabScene, avatar: true, captionsLeft: 330 },
  mihrabLight: { component: MihrabScene, avatar: true, captionsLeft: 330 },
  starsLamp: { component: StarsLampScene, avatar: true, captionsLeft: 330 },
  nameStar: { component: NameStarScene, avatar: true, captionsLeft: 330 },
  threeNights: { component: ThreeNightsScene, avatar: true, captionsLeft: 330 },
  dawnDusk: { component: DawnDuskScene, avatar: true, captionsLeft: 330 },
  scrollLight: { component: ScrollLightScene, avatar: true, captionsLeft: 330 },
  madyan: { component: MadyanScene, avatar: true, captionsLeft: 330 },
  market: { component: MarketScene, avatar: true, captionsLeft: 330 },
  marketDusk: { component: MarketScene, avatar: true, captionsLeft: 330 },
  aikah: { component: AikahScene, avatar: true, captionsLeft: 330 },
  scaleCheat: { component: ScaleScene, avatar: true, captionsLeft: 330 },
  scaleFair: { component: ScaleScene, avatar: true, captionsLeft: 330 },
  measureCheat: { component: MeasureScene, avatar: true, captionsLeft: 330 },
  measureFair: { component: MeasureScene, avatar: true, captionsLeft: 330 },
  coins: { component: CoinsScene, avatar: true, captionsLeft: 330 },
  doorLight: { component: DoorLightScene, avatar: true, captionsLeft: 330 },
  skyCloud: { component: SkyCloudScene, avatar: true, captionsLeft: 330 },
  quake: { component: QuakeScene, avatar: true, captionsLeft: 330 },
  cityQuiet: { component: CityQuietScene, avatar: true, captionsLeft: 330 },
  shareCake: { component: ShareCakeScene, avatar: true, captionsLeft: 330 },
  riverHome: { component: RiverHomeScene, avatar: true, captionsLeft: 330 },
  riverHomeNight: { component: RiverHomeScene, avatar: true, captionsLeft: 330 },
  homeReturn: { component: RiverHomeScene, avatar: true, captionsLeft: 330 },
  nestCare: { component: NestCareScene, avatar: true, captionsLeft: 330 },
  chestReeds: { component: ChestReedsScene, avatar: true, captionsLeft: 330 },
  chestRiver: { component: ChestRiverScene, avatar: true, captionsLeft: 330 },
  chestRiverNight: { component: ChestRiverScene, avatar: true, captionsLeft: 330 },
  chestPalace: { component: ChestPalaceScene, avatar: true, captionsLeft: 330 },
  palaceGarden: { component: PalaceGardenScene, avatar: true, captionsLeft: 330 },
  palaceNight: { component: PalaceGardenScene, avatar: true, captionsLeft: 330 },
  bankSteps: { component: BankStepsScene, avatar: true, captionsLeft: 330 },
  riverDawn: { component: RiverDawnScene, avatar: true, captionsLeft: 330 },
  rockCity: { component: RockCityScene, avatar: true, captionsLeft: 330 },
  rockCityDusk: { component: RockCityScene, avatar: true, captionsLeft: 330 },
  rockQuiet: { component: RockCityScene, avatar: true, captionsLeft: 330 },
  rockRumble: { component: RockCityScene, avatar: true, captionsLeft: 330 },
  rockCarve: { component: RockCarveScene, avatar: true, captionsLeft: 330 },
  oasis: { component: OasisScene, avatar: true, captionsLeft: 330 },
  cloudOasis: { component: OasisScene, avatar: true, captionsLeft: 330 },
  sproutLand: { component: SproutLandScene, avatar: true, captionsLeft: 330 },
  nearNight: { component: NearNightScene, avatar: true, captionsLeft: 330 },
  camelGraze: { component: CamelScene, avatar: true, captionsLeft: 330 },
  camelMeadow: { component: CamelScene, avatar: true, captionsLeft: 330 },
  camelWell: { component: ShalihWellScene, avatar: true, captionsLeft: 330 },
  wellJars: { component: ShalihWellScene, avatar: true, captionsLeft: 330 },
  wellEmpty: { component: ShalihWellScene, avatar: true, captionsLeft: 330 },
  wellOld: { component: ShalihWellScene, avatar: true, captionsLeft: 330 },
  turnBoard: { component: TurnBoardScene, avatar: true, captionsLeft: 330 },
  threeDays: { component: ThreeDaysScene, avatar: true, captionsLeft: 330 },
  petCare: { component: PetCareScene, avatar: true, captionsLeft: 330 },
  swingTurn: { component: SwingTurnScene, avatar: true, captionsLeft: 330 },
  adValley: { component: AdValleyScene, avatar: true, captionsLeft: 330 },
  adValleyDusk: { component: AdValleyScene, avatar: true, captionsLeft: 330 },
  adNight: { component: AdValleyScene, avatar: true, captionsLeft: 330 },
  adDawn: { component: AdValleyScene, avatar: true, captionsLeft: 330 },
  adQuiet: { component: AdValleyScene, avatar: true, captionsLeft: 330 },
  adStrong: { component: AdStrongScene, avatar: true, captionsLeft: 330 },
  adGarden: { component: AdGardenScene, avatar: true, captionsLeft: 330 },
  adPillars: { component: AdPillarsScene, avatar: true, captionsLeft: 330 },
  adPalace: { component: AdPalaceScene, avatar: true, captionsLeft: 330 },
  adPath: { component: AdPathScene, avatar: true, captionsLeft: 330 },
  rainGift: { component: RainGiftScene, avatar: true, captionsLeft: 330 },
  creatures: { component: CreaturesScene, avatar: true, captionsLeft: 330 },
  cloudComing: { component: CloudComingScene, avatar: true, captionsLeft: 330 },
  cloudOver: { component: CloudComingScene, avatar: true, captionsLeft: 330 },
  windSigns: { component: WindSignsScene, avatar: true, captionsLeft: 330 },
  windValley: { component: WindValleyScene, avatar: true, captionsLeft: 330 },
  windDays: { component: WindDaysScene, avatar: true, captionsLeft: 330 },
  westWind: { component: WestWindScene, avatar: true, captionsLeft: 330 },
  adSafe: { component: AdSafeScene, avatar: true, captionsLeft: 330 },
  windowCloud: { component: WindowScene, avatar: true, captionsLeft: 330 },
  windowRain: { component: WindowScene, avatar: true, captionsLeft: 330 },
  windHome: { component: WindHomeScene, avatar: true, captionsLeft: 330 },
  earthEmpty: { component: EarthEmptyScene, avatar: true, captionsLeft: 330 },
  earthGlobe: { component: EarthGlobeScene, avatar: true, captionsLeft: 330 },
  soil: { component: SoilScene, avatar: true, captionsLeft: 330 },
  names: { component: NamesScene, avatar: true, captionsLeft: 330 },
  learn: { component: LearnScene, avatar: true, captionsLeft: 330 },
  salamSky: { component: SalamSkyScene, avatar: true, captionsLeft: 330 },
  salamHome: { component: SalamHomeScene, avatar: true, captionsLeft: 330 },
  duskLand: { component: DuskLandScene, avatar: true, captionsLeft: 330 },
  fireSoil: { component: FireSoilScene, avatar: true, captionsLeft: 330 },
  paradise: { component: ParadiseScene, avatar: true, captionsLeft: 330 },
  oneTree: { component: OneTreeScene, avatar: true, captionsLeft: 330 },
  treeDusk: { component: OneTreeScene, avatar: true, captionsLeft: 330 },
  leavesFall: { component: LeavesFallScene, avatar: true, captionsLeft: 330 },
  nightGlow: { component: NightGlowScene, avatar: true, captionsLeft: 330 },
  spill: { component: SpillScene, avatar: true, captionsLeft: 330 },
  dawnLight: { component: DawnLightScene, avatar: true, captionsLeft: 330 },
  bloom: { component: BloomScene, avatar: true, captionsLeft: 330 },
  lightPath: { component: LightPathScene, avatar: true, captionsLeft: 330 },
  doa: { component: DoaScene, avatar: false, captionsLeft: null },
  shore: { component: ShoreScene, avatar: true, captionsLeft: 330 },
  return: { component: ReturnScene, avatar: true, captionsLeft: 330 },
  hikmah: { component: HikmahScene, avatar: false, captionsLeft: 520, ghuStage: true },
  quiz: { component: QuizScene, avatar: false, captionsLeft: 520, ghuStage: true },
  outro: { component: OutroScene, avatar: false, captionsLeft: 520, ghuStage: true },
};
