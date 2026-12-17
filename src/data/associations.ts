export type UefaAssociation = { id:string; name:string; code:string };
export const uefaAssociations:UefaAssociation[]=[
{id:'AL',name:'Albania',code:'ALB'},{id:'AD',name:'Andorra',code:'AND'},{id:'AM',name:'Armenia',code:'ARM'},{id:'AT',name:'Austria',code:'AUT'},{id:'AZ',name:'Azerbaijan',code:'AZE'},
{id:'BY',name:'Belarus',code:'BLR'},{id:'BE',name:'Belgium',code:'BEL'},{id:'BA',name:'Bosnia and Herzegovina',code:'BIH'},{id:'BG',name:'Bulgaria',code:'BUL'},{id:'HR',name:'Croatia',code:'CRO'},
{id:'CY',name:'Cyprus',code:'CYP'},{id:'CZ',name:'Czechia',code:'CZE'},{id:'DK',name:'Denmark',code:'DEN'},{id:'GB-ENG',name:'England',code:'ENG'},{id:'EE',name:'Estonia',code:'EST'},
{id:'FO',name:'Faroe Islands',code:'FRO'},{id:'FI',name:'Finland',code:'FIN'},{id:'FR',name:'France',code:'FRA'},{id:'GE',name:'Georgia',code:'GEO'},{id:'DE',name:'Germany',code:'GER'},
{id:'GI',name:'Gibraltar',code:'GIB'},{id:'GR',name:'Greece',code:'GRE'},{id:'HU',name:'Hungary',code:'HUN'},{id:'IS',name:'Iceland',code:'ISL'},{id:'IL',name:'Israel',code:'ISR'},
{id:'IT',name:'Italy',code:'ITA'},{id:'KZ',name:'Kazakhstan',code:'KAZ'},{id:'XK',name:'Kosovo',code:'KOS'},{id:'LV',name:'Latvia',code:'LVA'},{id:'LI',name:'Liechtenstein',code:'LIE'},
{id:'LT',name:'Lithuania',code:'LTU'},{id:'LU',name:'Luxembourg',code:'LUX'},{id:'MT',name:'Malta',code:'MLT'},{id:'MD',name:'Moldova',code:'MDA'},{id:'ME',name:'Montenegro',code:'MNE'},
{id:'NL',name:'Netherlands',code:'NED'},{id:'MK',name:'North Macedonia',code:'MKD'},{id:'GB-NIR',name:'Northern Ireland',code:'NIR'},{id:'NO',name:'Norway',code:'NOR'},{id:'PL',name:'Poland',code:'POL'},
{id:'PT',name:'Portugal',code:'POR'},{id:'IE',name:'Republic of Ireland',code:'IRL'},{id:'RO',name:'Romania',code:'ROU'},{id:'RU',name:'Russia',code:'RUS'},{id:'SM',name:'San Marino',code:'SMR'},
{id:'GB-SCO',name:'Scotland',code:'SCO'},{id:'RS',name:'Serbia',code:'SRB'},{id:'SK',name:'Slovakia',code:'SVK'},{id:'SI',name:'Slovenia',code:'SVN'},{id:'ES',name:'Spain',code:'ESP'},
{id:'SE',name:'Sweden',code:'SWE'},{id:'CH',name:'Switzerland',code:'SUI'},{id:'TR',name:'Türkiye',code:'TUR'},{id:'UA',name:'Ukraine',code:'UKR'},{id:'GB-WAL',name:'Wales',code:'WAL'}
];
if(uefaAssociations.length!==55) throw new Error('Expected 55 UEFA associations, found '+uefaAssociations.length);
export type PointsRule={win:number;draw:number;loss:number};
export type Tiebreaker='points'|'goalDifference'|'goalsFor'|'headToHead'|'wins'|'fairPlay'|'playoff';
export type DomesticLeagueRules={
 id:string;associationId:string;season:string;division:number;teamCount:number;
 schedule:'singleRoundRobin'|'doubleRoundRobin'|'splitAfterRegularSeason'|'custom';
 points:PointsRule;tiebreakers:Tiebreaker[];promotionPlaces:number;relegationPlaces:number;
 playoff?:{enabled:boolean;description:string};
 dataStatus:'verified'|'needsVerification'|'illustrative';
 sourceNotes:string;
};
export const seasonStart='2026-07-01';
