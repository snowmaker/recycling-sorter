// The short captions are visual cues. No cart names or instructions.
// A comparison can be discovered in either order. Stable keys survive
// changes to the running order, to the models and to the captions.
export const tells={
 coffeeCup:['Paper cup','Kraft sleeve & seam'],
 foamCup:['Foam cup','Bumpy & matte'],
 coldCup:['Plastic cup','See-through ribs'],
 mug:['Mug','Big loop handle'],
 coinCell:['Coin cells','Two + stamps'],
 lid:['Jar lid','Red star seal'],
 tuna:['Tuna can','Deep silver rim'],
 cupLid:['Sip lid','Raised sip slot'],
 pieTin:['Pie tin','Wide fluted edge'],
 pen:['Pen','Clip & pointed tip'],
 vape:['Vape','Black tip & light'],
 fork:['Plant fork','One fork, leaf seal'],
 utensils:['Utensils','Crossed blue pair'],
 toy:['Toy car','Twin racing stripes'],
 robot:['Electric car','Red aerial light'],
 silver:['Bottle','Blue cap & neck'],
 silverCan:['Silver can','Flat pull tab'],
 juice:['Juice box','Square folded top'],
 chips:['Chip bag','Puffy, crimped ends'],
 foil:['Foil ball','Faceted ball'],
 bag:['Film bag','Two floppy handles'],
 spray:['Spray bottle','Long trigger'],
 aerosol:['Aerosol','Little round valve'],
 paint:['Paint can','Thin wire handle'],
 bucket:['Bucket','High green handle'],
 foam:['Packing foam','White notches'],
 takeaway:['Takeout box','Dark tray'],
 eggCarton:['Egg carton','Row of mint feet'],
 clamshell:['Clamshell','Clear, purple seal'],
 milkCarton:['Milk carton','Folded roof'],
 soupCarton:['Soup carton','Square red sides'],
 jug:['Milk jug','Cap & side handle'],
 film:['Bubble wrap','Curled, bubbly edge'],
 sticky:['Notes','Yellow paper curl'],
 pin:['Lapel pin','Black sensor bar'],
 powerbank:['Power bank','Bolt & USB ports'],
 laptopBattery:['Battery pack','Gold contacts'],
 phone:['Phone','Lit screen'],
 magazine:['Magazine','Curled pages'],
 nineVolt:['9V','Two metal snaps'],
 headset:['VR headset','One wide visor'],
 goggles:['Goggles','Two round lenses'],
 tub:['Yogurt tub','Snap-on lid'],
 pot:['Plant pot','Orange flared rim'],
 tin:['Soup can','Metal ridges'],
 pet:['Water bottle','Long neck & cap'],
 sport:['Sports bottle','Drinking nozzle'],
 soda:['Soda bottle','Green shoulders'],
 can:['Soda can','Round metal ends'],
 seltzer:['Seltzer can','Smooth tall sides'],
 energy:['Energy can','Flat metal top'],
 cableCar:['Cable car','Windows & rails'],
 juicer:['Juicer','Orange cone'],parcel:['Parcel','White address slip']
};
const pairs=[
 ['coffeeCup','foamCup'],['coffeeCup','coldCup'],['foamCup','coldCup'],['mug','coffeeCup'],['mug','coldCup'],
 ['coinCell','lid'],['coinCell','tuna'],['cupLid','lid'],['cupLid','coinCell'],['cupLid','tuna'],['cupLid','pieTin'],
 ['pen','vape'],['fork','utensils'],['toy','robot'],['silver','silverCan'],['juice','chips'],['foil','bag'],
 ['spray','aerosol'],['paint','bucket'],['foam','takeaway'],['foam','eggCarton'],['foam','clamshell'],
 ['eggCarton','clamshell'],['eggCarton','takeaway'],['milkCarton','jug'],['soupCarton','jug'],
 ['film','takeaway'],['film','clamshell'],['sticky','pin'],['powerbank','takeaway'],['laptopBattery','takeaway'],
 ['phone','magazine'],['nineVolt','juice'],['headset','goggles'],['tub','tin'],['pot','tin'],
 ['pot','coffeeCup'],['tub','coffeeCup'],['pet','can'],['soda','can'],['soda','seltzer'],['sport','energy'],
 ['jug','juicer'],['cableCar','parcel'],['cableCar','toy']
];
export const comparisons=pairs.map(([a,b])=>({id:a+'-'+b,a,b}));
export const compareByType=new Map();
for(const pair of comparisons)for(const type of [pair.a,pair.b]){
 if(!compareByType.has(type))compareByType.set(type,[]);
 compareByType.get(type).push(pair);
}
export function difference({a,b},portrait){
 return [a,b].map(k=>{
  const [what,tell]=tells[k];
  return '<div class="sample-pair"><span>'+portrait(k)+'</span><b>'+what+'</b><small>'+tell+'</small></div>';
 }).join('');
}
