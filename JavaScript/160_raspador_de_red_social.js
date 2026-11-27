var FORTUNAS = [
    ["doe", "260000"],
    ["klein", "4388194900"],
    ["wagner", "2294330900"],
    ["johnson", "7935709500"],
    ["cleveland", "3825480300"],
    ["ford", "1601966400"],
    ["schneider", "3025392100"],
    ["roosevelt", "3804052100"],
    ["sanchez", "7789183000"],
    ["kennedy", "1165318200"],
    ["truman", "993067000"],
    ["nixon", "2399732600"],
    ["gomez", "4152627600"],
    ["washington", "3928812100"],
    ["arthur", "9499066400"],
    ["harding", "1637579000"],
    ["madison", "6496075300"],
    ["wilson", "2482125900"],
    ["tyler", "1834460700"],
    ["buchanan", "4162546600"],
    ["pierce", "4016575700"],
    ["reagan", "5338495000"],
    ["zechiel", "2983604400"],
    ["adams", "5521554200"],
    ["quincy", "4357210000"],
    ["coolidge", "2955987100"],
    ["lincoln", "1997880100"],
    ["fischer", "3214818000"],
    ["perez", "5914288900"],
    ["schmidt", "1083390400"],
    ["mckinley", "2616681900"],
    ["carter", "3235936900"],
    ["buren", "1288350100"],
    ["huffman", "5217416000"],
    ["hoover", "2859483100"],
    ["taylor", "3284000000"],
    ["muller", "2453790900"],
    ["grant", "3959689300"],
    ["garfield", "5461433400"],
    ["monroe", "2781908300"],
    ["harrison", "4298623700"],
    ["clinton", "3199172400"],
    ["taft", "4511006100"],
    ["polk", "778588000"],
    ["jackson", "4838474600"],
    ["hayes", "2622450300"],
    ["eisenhower", "1996866700"],
    ["becker", "1621265500"],
    ["richter", "3400721900"],
    ["meyer", "5333057100"],
    ["fillmore", "1598166800"],
    ["jefferson", "3026987500"],
    ["bush", "5258828200"]
];

function buscar_total(objetivo) {
    var i = 0;
    while (i < FORTUNAS.length) {
        if (FORTUNAS[i][0] === objetivo) {
            return FORTUNAS[i][1];
        }
        i = i + 1;
    }
    return "0";
}

function principal() {
    var objetivo = input().trim().toLowerCase();
    var total = buscar_total(objetivo);
    output(total + "\n");
}

principal();
