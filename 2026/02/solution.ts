const file = Bun.argv[2] === "sample" ? "sample_input.txt" : "input.txt";
const input = (await Bun.file(`${import.meta.dir}/${file}`).text()).trimEnd();

const colors: Record<string, number> = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };
const colorsMaxDistance: Record<string, number> = { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5 };

function part1(program: string): number {
    let position = "r";
    let total = 0;

    for (const instruction of program) {
        const difference = colors[instruction]! - colors[position]!;
        if (difference <= 0) {
            total += difference + 6;
        } else {
            total += difference;
        }
        position = instruction;
    }
    return total;
}

function part2(program: string): number {
    const sortedProgram = program
        .split("")
        .sort((a, b) => colorsMaxDistance[b]! - colorsMaxDistance[a]!)
        .join("");
    return part1(sortedProgram);
}

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));
