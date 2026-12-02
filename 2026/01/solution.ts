const file = Bun.argv[2] === "sample" ? "sample_input.txt" : "input.txt";
const input = (await Bun.file(`${import.meta.dir}/${file}`).text()).trimEnd();
const lines = input.split("\n");
const intLines: number[] = lines.map(Number);
const numCommonIdentifiers = 3;

function topKCommonIdentifiers(nums: number[], k: number, order: "ascending" | "descending" = "descending"): number[] {
    if (k <= 0 || nums.length === 0) return [];

    // Count Frequencies using a Map
    const counts = new Map<number, number>();
    for (const num of nums) {
        counts.set(num, (counts.get(num) ?? 0) + 1);
    }

    // Sort entries by frequency, and desired direction, and take the top X
    const direction = order === "descending" ? 1 : -1;
    return Array.from(counts.entries())
        .sort((a, b) => (b[1] - a[1]) * direction)
        .slice(0, k)
        .map(([num]) => num);
}

function part1(lines: number[]): number {
    const topCommonIdentifiers = topKCommonIdentifiers(lines, numCommonIdentifiers);
    return topCommonIdentifiers.reduce((total, n) => total * n, 1);
}

function part2(lines: number[]): number {
    const topCommonIdentifiers = topKCommonIdentifiers(lines, numCommonIdentifiers, "ascending");
    return topCommonIdentifiers.reduce((total, n) => total * n, 1);
}

console.log("Part 1:", part1(intLines));
console.log("Part 2:", part2(intLines));
