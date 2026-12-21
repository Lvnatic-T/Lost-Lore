({
    name: "Mewtwonite A",
    spritenum: 60066,
    megaStone: {"Mewtwo-Armored": "Mewtwo-Mega-Armored"},
    itemUser: ["Mewtwo-Armored"],
    onTakeItem(item, source) {
    	return !item.megaStone?.[source.baseSpecies.baseSpecies];
    },
    num: -60066,
    gen: 6,
    isNonstandard: "Past",
})