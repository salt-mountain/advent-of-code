const file = Bun.argv[2] === "sample" ? "sample_input.txt" : "input.txt";
const input = (await Bun.file(`${import.meta.dir}/${file}`).text()).trimEnd();
const lines = input.split("\n");

function part1(lines: string[]): number {
    return 0;
}

function part2(lines: string[]): number {
    return 0;
}

console.log("Part 1:", part1(lines));
console.log("Part 2:", part2(lines));
