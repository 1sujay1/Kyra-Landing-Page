// Phase 1 farm layout: one entry per farm, drawn over images/layout/phase-1.webp.
// points/label are pixel positions on that image (2340 x 1300). Update `sold` as farms are booked.

export const layoutImage = { width: 2340, height: 1300 };

export type LayoutFarm = { id: string; cents: number; sold: boolean; points: [number, number][]; label: [number, number] };

export const farms: LayoutFarm[] = [
  { id: '1', cents: 27.5, sold: false, points: [[242,131],[242,499],[101,496],[54,131]], label: [157,288] },
  { id: '2', cents: 20, sold: false, points: [[433,131],[433,366],[248,366],[248,131]], label: [317,284] },
  { id: '2A', cents: 10, sold: false, points: [[433,372],[433,499],[248,499],[248,372]], label: [317,434] },
  { id: '3', cents: 19.8, sold: false, points: [[433,504],[433,650],[181,650],[160,504]], label: [317,572] },
  { id: '3A', cents: 10, sold: false, points: [[433,655],[433,746],[197,746],[185,655]], label: [317,702] },
  { id: '4', cents: 27, sold: false, points: [[433,751],[433,982],[236,982],[200,751]], label: [317,905] },
  { id: '5', cents: 24.1, sold: false, points: [[433,986],[433,1237],[240,1237],[236,986]], label: [317,1119] },
  { id: '6', cents: 24.5, sold: true, points: [[680,962],[680,1202],[486,1204],[486,962]], label: [570,1057] },
  { id: '7', cents: 25, sold: true, points: [[680,709],[680,957],[486,957],[486,709]], label: [570,845] },
  { id: '8', cents: 25, sold: true, points: [[680,432],[680,704],[486,704],[486,432]], label: [570,578] },
  { id: '9', cents: 25.6, sold: true, points: [[680,143],[680,428],[486,428],[486,141]], label: [566,316] },
  { id: '10', cents: 15.3, sold: true, points: [[878,145],[878,301],[686,301],[686,143]], label: [757,225] },
  { id: '10A', cents: 10, sold: false, points: [[878,305],[878,422],[686,422],[686,305]], label: [757,371] },
  { id: '11', cents: 25, sold: false, points: [[878,426],[878,704],[686,704],[686,426]], label: [757,569] },
  { id: '12', cents: 13, sold: false, points: [[878,709],[878,844],[686,844],[686,709]], label: [757,766] },
  { id: '12A', cents: 10, sold: false, points: [[878,849],[878,962],[686,962],[686,849]], label: [757,904] },
  { id: '13', cents: 10, sold: false, points: [[878,966],[878,1068],[686,1068],[686,966]], label: [760,1016] },
  { id: '13A', cents: 13.1, sold: false, points: [[878,1072],[878,1198],[686,1202],[686,1072]], label: [760,1128] },
  { id: '14', cents: 21.5, sold: true, points: [[1121,944],[1121,1183],[941,1186],[941,944]], label: [1007,1063] },
  { id: '15', cents: 21.5, sold: true, points: [[1121,701],[1121,939],[941,939],[941,701]], label: [1004,816] },
  { id: '16', cents: 22, sold: true, points: [[1121,456],[1121,696],[941,696],[941,456]], label: [1004,578] },
  { id: '17', cents: 22, sold: true, points: [[1121,159],[1121,451],[941,451],[941,157]], label: [1004,328] },
  { id: '18', cents: 23.5, sold: true, points: [[1319,254],[1319,463],[1121,463],[1121,249]], label: [1199,376] },
  { id: '19', cents: 11.5, sold: false, points: [[1319,468],[1319,588],[1121,588],[1121,468]], label: [1199,534] },
  { id: '19A', cents: 10, sold: false, points: [[1319,592],[1319,708],[1121,708],[1121,592]], label: [1199,649] },
  { id: '20', cents: 11.5, sold: false, points: [[1319,712],[1319,830],[1121,830],[1121,712]], label: [1199,771] },
  { id: '20A', cents: 10, sold: false, points: [[1319,835],[1319,948],[1121,948],[1121,835]], label: [1199,889] },
  { id: '21', cents: 7, sold: false, points: [[1319,952],[1319,1061],[1121,1061],[1121,952]], label: [1199,1006] },
  { id: '21A', cents: 15, sold: true, points: [[1319,1065],[1319,1175],[1121,1183],[1121,1065]], label: [1199,1124] },
  { id: '22', cents: 23, sold: false, points: [[1551,828],[1551,1081],[1380,1098],[1380,828]], label: [1441,939] },
  { id: '23', cents: 21, sold: false, points: [[1551,584],[1551,822],[1380,822],[1380,584]], label: [1441,681] },
  { id: '24', cents: 23.9, sold: true, points: [[1551,317],[1551,578],[1380,578],[1380,275]], label: [1457,445] },
  { id: '25', cents: 23, sold: true, points: [[1759,363],[1759,602],[1560,602],[1560,319]], label: [1631,545] },
  { id: '26', cents: 20.5, sold: false, points: [[1759,608],[1759,855],[1560,855],[1560,608]], label: [1631,745] },
  { id: '27', cents: 21, sold: false, points: [[1759,861],[1759,1086],[1560,1086],[1560,861]], label: [1631,990] },
  { id: '28', cents: 16.8, sold: false, points: [[1951,486],[1951,683],[1814,683],[1814,418]], label: [1880,575] },
  { id: '28A', cents: 10, sold: true, points: [[1951,689],[1951,863],[1814,863],[1814,689]], label: [1880,775] },
  { id: '29', cents: 22.2, sold: false, points: [[2105,558],[2105,863],[1959,863],[1957,489]], label: [2020,683] },
  { id: '30', cents: 30, sold: false, points: [[2105,869],[2110,1065],[1812,1077],[1812,869]], label: [1959,959] },
  { id: '31', cents: 37.9, sold: false, points: [[2274,642],[2286,1045],[2115,1065],[2110,561]], label: [2208,786] },
];
