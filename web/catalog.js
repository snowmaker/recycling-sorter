// The belt, replay, studio portraits and report all use this one registry.
// The first 22 models retain their old IDs to preserve the player's book.
import {petBottle,jug,tub} from './props/plastic.js';
import {paper,box} from './props/paper.js';
import {bag,hanger,hose,lights} from './props/wraps.js';
import {aa,powerbank,vape} from './props/batteries.js';
import {mug,foam,clog} from './props/trash.js';
import {duck,bowling,juicer,trophy,keyboard,lanyards} from './props/finds.js';
import {can} from './props/cans.js';
import * as metal from './props/metal.js';
import * as plastic from './props/molding.js';
import * as print from './props/print-shop.js';
import * as mixed from './props/mixed.js';
import * as tech from './props/circuits.js';
import * as local from './props/haight.js';

// A flat object can be tilted a little farther in the book to show its face.
const flat=new Set('lid pieTin tuna cupLid mail paper magazine cardboard wrapping sticky pitch pen fork bands utensils keyboard lanyards powerbank phone coinCell laptopBattery pin'.split(' '));
const tangles=new Set(['bag','hose','hanger','lights']);
const kinds={};
function shelf(cat,rows){
 for(const [key,shift,name,model,fact,cap,why] of rows){
  const make=(choice,display)=>{
   const source=model(choice,display);
   return {obj:source.obj||source,name};
  };
  kinds[key]={name,cat,shift,make,fact,cap,why,flat:flat.has(key),wraps:tangles.has(key)};
 }
}
shelf('can',[
 ['can',1,'Soda can',can],
 ['seltzer',1,'Seltzer can',metal.seltzer],
 ['tallboy',3,'Tallboy',metal.tallboy],
 ['crushed',3,'Crushed can',metal.crushed],
 ['energy',3,'Energy drink can',metal.energy],
 ['tin',3,'Soup can',metal.tin],
 ['tuna',3,'Tuna can',metal.tuna],
 ['aerosol',5,'Empty aerosol',metal.aerosol],
 ['pieTin',3,'Pie tin',metal.pieTin,'foil'],
 ['foil',3,'Foil ball',metal.foil,'foil'],
 ['paint',5,'Dry paint can',metal.paintCan,'paint'],
 ['lid',3,'Metal jar lid',metal.lid],
 ['silverCan',4,'Silver can',metal.silverCan]
]);
shelf('plastic',[
 ['pet',1,'Water bottle',petBottle,'caps'],
 ['soda',1,'Two-liter bottle',plastic.soda,'caps'],
 ['sport',3,'Sports bottle',plastic.sport,'caps'],
 ['silver',4,'Silver plastic bottle',plastic.silver,'caps'],
 ['spray',5,'Spray bottle',plastic.spray],
 ['detergent',5,'Detergent jug',plastic.detergent],
 ['jug',2,'Milk jug',jug],
 ['tub',2,'Yogurt tub',tub],
 ['clamshell',2,'Berry clamshell',plastic.clamshell],
 ['takeaway',2,'Takeout box',plastic.takeaway],
 ['cupLid',2,'Plastic lid',plastic.cupLid,'cups'],
 ['coldCup',2,'Plastic cup',plastic.coldCup],
 ['pot',4,'Plastic flowerpot',plastic.pot,'rigid'],
 ['toy',4,'Plastic toy car',plastic.toy,'rigid'],
 ['utensils',4,'Plastic utensils',plastic.utensils,'rigid'],
 ['bucket',5,'Plastic bucket',plastic.bucket]
]);
shelf('paper',[
 ['paper',1,'Newspaper',paper],
 ['box',1,'Shipping box',box],
 ['parcel',1,'Small parcel',print.parcel],
 ['movingBox',5,'Moving box',print.movingBox],
 ['cardboard',1,'Flat cardboard',print.cardboard],
 ['magazine',2,'Magazine',print.magazine],
 ['mail',2,'Junk mail',print.mail],
 ['cereal',2,'Cereal box',print.cereal],
 ['eggCarton',2,'Egg carton',print.eggCarton],
 ['paperBag',2,'Paper bag',print.paperBag],
 ['shoeBox',5,'Shoebox',print.shoeBox],
 ['tube',5,'Cardboard tube',print.tube],
 ['juice',4,'Juice box',print.juice,'cartons'],
 ['milkCarton',4,'Milk carton',print.milkCarton,'cartons'],
 ['soupCarton',4,'Soup carton',print.soupCarton,'cartons'],
 ['coffeeCup',2,'Paper coffee cup',print.coffeeCup,'cups'],
 ['sticky',7,'Sticky notes',print.sticky],
 ['wrapping',6,'Wrapping paper',print.wrapping],
 ['shredded',6,'Shredded paper',print.shredded,'shredded']
]);
shelf('trash',[
 ['bag',2,'Plastic bag',bag,'film'],
 ['chips',3,'Chip bag',mixed.chips,'mylar'],
 ['film',3,'Bubble wrap',mixed.film,'film'],
 ['foam',2,'Packing foam',foam,'foam'],
 ['foamCup',2,'Foam cup',mixed.foamCup,'foam'],
 ['mug',2,'Ceramic mug',mug,'ceramic'],
 ['hanger',4,'Coat hanger',hanger,'hanger'],
 ['hose',5,'Garden hose',hose],
 ['lights',6,'Holiday lights',lights],
 ['pen',7,'Pen',mixed.pen],
 ['bands',5,'Rubber bands',mixed.bands],
 ['fork',4,'“Compostable” fork',mixed.fork,'compostable'],
 ['umbrella',5,'Broken umbrella',mixed.umbrella],
 ['clog',5,'Foam clog',clog],
 ['bow',6,'Gift bow',mixed.bow]
]);
shelf('battery',[
 ['aa',4,'AA batteries',aa,'cells'],
 ['nineVolt',4,'9V battery',tech.nineVolt,'cells'],
 ['coinCell',4,'Coin cells',tech.coinCell,'cells'],
 ['powerbank',4,'Power bank',powerbank,'cells'],
 ['vape',7,'Disposable vape',vape,'cells'],
 ['phone',4,'Old phone',tech.phone,'cells'],
 ['laptopBattery',6,'Laptop battery',tech.laptopBattery,'cells'],
 ['robot',4,'Electronic toy car',plastic.robot,'cells']
]);
// Finds have a punchline plus an explanation specific to this object on
// the hand-sort line. Only the separate fact index teaches curbside rules.
function find(key,day,name,make,cat,cap,why,cell=false){
 shelf(cat,[[key,day,name,make,cell?'cells':undefined,cap,why]]);
}
find('bowling',5,'Bowling ball',bowling,'trash','One more and Marco can open a lane.','Solid resin core');
find('duck',5,'Rubber duck',duck,'trash','Retired after 14,000 hours of debugging.','Rubber, no motor');
find('juicer',5,'$400 Wi-Fi juicer',juicer,'trash','Someone kept the motor. And the Wi-Fi password.','Empty shell with rubber feet');
find('trophy',5,'Founder trophy',trophy,'trash','“World’s Okayest Founder.” Someone pivoted.','Mixed materials');
find('keyboard',7,'Mechanical keyboard',keyboard,'battery','The open-plan office just got quieter.','Circuit board inside');
find('lanyards',7,'Conference lanyards',lanyards,'trash','The conference about fewer conferences was canceled.','Fabric and metal clips');
find('goggles',5,'Playa goggles',local.goggles,'trash','Still set to sunrise.','Elastic and plastic');
find('horn',5,'Bike horn',local.horn,'trash','Heard three blocks away on Valencia.','Rubber and metal');
find('cableCar',5,'Tiny cable car',local.cableCar,'trash','No wait at the Powell Street turnaround.','Painted wood');
find('seal',5,'Plush sea lion',local.seal,'trash','Took the wrong pier home.','Stuffed fabric');
find('wheel',5,'Hoverboard wheel',tech.wheelUnit,'battery','Self-balancing was a stretch.','Battery in the hub',true);
find('headset',6,'VR headset',tech.headset,'battery','Marco can finally afford a virtual apartment.','Rechargeable headset',true);
find('hoodie',7,'Startup hoodie',local.hoodie,'trash','404. Employer not found.','Fabric and drawstrings');
find('pitch',7,'Series A deck',local.pitch,'paper','The hockey stick was on slide two.','All-paper binding');
find('pin',7,'AI lapel pin',tech.pin,'battery','“I’m sorry, I can’t sort myself.”','Tiny battery inside',true);
export const TYPES=kinds;
export const variants=Object.fromEntries(Object.keys(kinds).map(k=>[k,({pet:3,tub:2,paper:2})[k]||1]));
