const file = Bun.argv[2] === "sample" ? "sample_input.txt" : "input.txt";
const input = (await Bun.file(`${import.meta.dir}/${file}`).text()).trimEnd();
const lines = input.split("\n");

const grid: string[][] = lines.map((line) => line.split(""));
const rowsCount = grid.length;
const columnsCount = grid[0]!.length;
const TREE = "#";

// Out-of-range reads give undefined which is never equal to TREE
function isTree(x: number, y: number): boolean {
    return grid[y]?.[x] === TREE;
}

function part1(): number {
    let squareCounter = 0;

    for (let r = 0; r < rowsCount; r++) {
        for (let c = 0; c < columnsCount; c++) {
            if (!isTree(c, r)) {
                continue;
            }

            const limit = Math.min(rowsCount - r - 1, columnsCount - c - 1);

            for (let s = 1; s <= limit; s++) {
                if (grid[r]![c + s] === TREE && grid[r + s]![c + s] === TREE && grid[r + s]![c] === TREE) {
                    squareCounter += 1;
                }
            }
        }
    }
    return squareCounter;
}

function part2(): number {
    let squareCounter = 0;

    for (let r = 0; r < rowsCount; r++) {
        for (let c = 0; c < columnsCount; c++) {
            if (!isTree(c, r)) {
                continue;
            }

            for (let a = 1; a <= columnsCount - 1; a++) {
                for (let b = 0; b <= rowsCount - 1; b++) {
                    if (isTree(c + a, r + b) && isTree(c + a - b, r + a + b) && isTree(c - b, r + a)) {
                        squareCounter += 1;
                    }
                }
            }
        }
    }
    return squareCounter;
}

console.log("Part 1:", part1());
console.log("Part 2:", part2());
