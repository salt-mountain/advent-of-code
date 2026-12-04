const file = Bun.argv[2] === "sample" ? "sample_input.txt" : "input.txt";
const input = (await Bun.file(`${import.meta.dir}/${file}`).text()).trimEnd();
const lines = input.split("\n");

function minInstructions(barcode: string): number {
    let totalInstructions = 0;

    for (let p = 1; p <= barcode.length; p++) {
        let works = true;
        const colorBuckets = new Map<number, string>();

        for (let i = 0; i < barcode.length; i++) {
            if (barcode[i] === "?") {
                continue;
            }
            const color = barcode[i]!;
            const pile = i % p;
            const seen = colorBuckets.get(pile);

            if (!seen) {
                colorBuckets.set(pile, color);
            } else if (seen !== color) {
                works = false;
                break;
            }
        }

        if (works) {
            totalInstructions += p;
            break;
        }
    }
    return totalInstructions;
}

function part1(lines: string[]): number {
    let totalInstructions = 0;

    for (const line of lines) {
        totalInstructions += minInstructions(line);
    }

    return totalInstructions;
}

function part2(lines: string[]): number {
    return minInstructions(lines.join(""));
}

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
